package com.examly.springapp.controller;

import com.examly.springapp.model.LoanApplication;
import com.examly.springapp.service.LoanApplicationService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(LoanApplicationController.class)
public class LoanApplicationControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private LoanApplicationService service;

    @Autowired
    private ObjectMapper objectMapper;

    private LoanApplication sampleApplication() {
        return LoanApplication.builder()
                .id(1L)
                .fullName("Alice Smith")
                .email("alice@example.com")
                .phoneNumber("1234567890")
                .loanAmount(3000.0)
                .loanPurpose("Personal")
                .employmentStatus("Self-employed")
                .annualIncome(40000.0)
                .applicationDate(LocalDateTime.now())
                .status("Pending")
                .build();
    }

    @Test
    public void testCreateLoanApplication() throws Exception {
        LoanApplication app = sampleApplication();
        when(service.createApplication(any())).thenReturn(app);

        mockMvc.perform(post("/api/applications")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(app)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    public void testGetAllApplications() throws Exception {
        List<LoanApplication> apps = Arrays.asList(sampleApplication());
        when(service.getAllApplications(null)).thenReturn(apps);

        mockMvc.perform(get("/api/applications"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].fullName").value("Alice Smith"));
    }

    @Test
    public void testGetApplicationsByStatus() throws Exception {
        List<LoanApplication> apps = Arrays.asList(sampleApplication());
        when(service.getAllApplications("Pending")).thenReturn(apps);

        mockMvc.perform(get("/api/applications?status=Pending"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].status").value("Pending"));
    }

    @Test
    public void testGetApplicationById() throws Exception {
        LoanApplication app = sampleApplication();
        when(service.getApplicationById(1L)).thenReturn(app);

        mockMvc.perform(get("/api/applications/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("alice@example.com"));
    }

    @Test
    public void testUpdateApplicationStatus() throws Exception {
        LoanApplication app = sampleApplication();
        app.setStatus("Approved");
        when(service.updateApplicationStatus(eq(1L), eq("Approved"), eq(null))).thenReturn(app);

        String body = objectMapper.writeValueAsString(new StatusUpdate("Approved", null));
        mockMvc.perform(put("/api/applications/1/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Approved"));
    }

    @Test
    public void testUpdateApplicationStatusRejected() throws Exception {
        LoanApplication app = sampleApplication();
        app.setStatus("Rejected");
        app.setRejectionReason("Insufficient income");
        when(service.updateApplicationStatus(eq(1L), eq("Rejected"), eq("Insufficient income"))).thenReturn(app);

        String body = objectMapper.writeValueAsString(new StatusUpdate("Rejected", "Insufficient income"));
        mockMvc.perform(put("/api/applications/1/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Rejected"))
                .andExpect(jsonPath("$.rejectionReason").value("Insufficient income"));
    }

    // Helper for update status body
    static class StatusUpdate {
        public String status;
        public String rejectionReason;
        StatusUpdate(String status, String reason) {
            this.status = status;
            this.rejectionReason = reason;
        }
    }
}
