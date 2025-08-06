package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.exception.ValidationException;
import com.examly.springapp.model.LoanApplication;
import com.examly.springapp.repository.LoanApplicationRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.Optional;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

public class LoanApplicationServiceTest {
    @Mock
    private LoanApplicationRepository repository;

    @InjectMocks
    private LoanApplicationService service;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    private LoanApplication sampleApplication() {
        return LoanApplication.builder()
                .id(1L)
                .fullName("John Doe")
                .email("john@example.com")
                .phoneNumber("1234567890")
                .loanAmount(2000.0)
                .loanPurpose("Home")
                .employmentStatus("Employed")
                .annualIncome(50000.0)
                .applicationDate(LocalDateTime.now())
                .status("Pending")
                .build();
    }

    @Test
    public void testCreateLoanApplication_Valid() {
        LoanApplication app = sampleApplication();
        when(repository.save(any())).thenReturn(app);
        LoanApplication created = service.createApplication(app);
        assertEquals(app.getFullName(), created.getFullName());
    }

    @Test
    public void testCreateLoanApplication_InvalidLoanAmount() {
        LoanApplication app = sampleApplication();
        app.setLoanAmount(900.0);
        ValidationException e = assertThrows(ValidationException.class, () -> service.createApplication(app));
        assertTrue(e.getMessage().contains("Loan amount must be between $1,000 and $50,000"));
    }

    @Test
    public void testGetAllApplications_NoStatus() {
        when(repository.findAll()).thenReturn(Arrays.asList(sampleApplication()));
        List<LoanApplication> apps = service.getAllApplications(null);
        assertFalse(apps.isEmpty());
    }

    @Test
    public void testGetAllApplications_WithStatus() {
        when(repository.findByStatus("Pending")).thenReturn(Arrays.asList(sampleApplication()));
        List<LoanApplication> apps = service.getAllApplications("Pending");
        assertEquals(1, apps.size());
    }

    @Test
    public void testGetApplicationById_Found() {
        LoanApplication app = sampleApplication();
        when(repository.findById(1L)).thenReturn(Optional.of(app));
        LoanApplication found = service.getApplicationById(1L);
        assertEquals(app.getEmail(), found.getEmail());
    }

    @Test
    public void testGetApplicationById_NotFound() {
        when(repository.findById(1L)).thenReturn(Optional.empty());
        assertThrows(ResourceNotFoundException.class, () -> service.getApplicationById(1L));
    }

    @Test
    public void testUpdateApplicationStatus_Approved() {
        LoanApplication app = sampleApplication();
        when(repository.findById(1L)).thenReturn(Optional.of(app));
        when(repository.save(any())).thenReturn(app);
        LoanApplication updated = service.updateApplicationStatus(1L, "Approved", null);
        assertEquals("Approved", updated.getStatus());
        assertNull(updated.getRejectionReason());
    }

    @Test
    public void testUpdateApplicationStatus_RejectedWithReason() {
        LoanApplication app = sampleApplication();
        when(repository.findById(1L)).thenReturn(Optional.of(app));
        when(repository.save(any())).thenReturn(app);
        LoanApplication updated = service.updateApplicationStatus(1L, "Rejected", "Insufficient income");
        assertEquals("Rejected", updated.getStatus());
        assertEquals("Insufficient income", updated.getRejectionReason());
    }

    @Test
    public void testUpdateApplicationStatus_RejectedNoReason() {
        LoanApplication app = sampleApplication();
        when(repository.findById(1L)).thenReturn(Optional.of(app));
        ValidationException e = assertThrows(ValidationException.class,
                () -> service.updateApplicationStatus(1L, "Rejected", null));
        assertTrue(e.getMessage().contains("Rejection reason is required"));
    }

    @Test
    public void testUpdateApplicationStatus_InvalidStatus() {
        LoanApplication app = sampleApplication();
        when(repository.findById(1L)).thenReturn(Optional.of(app));
        ValidationException e = assertThrows(ValidationException.class,
                () -> service.updateApplicationStatus(1L, "Unknown", null));
        assertTrue(e.getMessage().contains("Invalid status"));
    }
}
