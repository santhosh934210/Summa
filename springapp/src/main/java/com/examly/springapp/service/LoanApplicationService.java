package com.examly.springapp.service;

import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.exception.ValidationException;
import com.examly.springapp.model.LoanApplication;
import com.examly.springapp.repository.LoanApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LoanApplicationService {

    @Autowired
    private LoanApplicationRepository repo;

//     public List<LoanApplication> getApplicationsByStatus(String status) {
//     return repo.findByStatusIgnoreCase(status);
// }
// public List<LoanApplication> getApplicationsByStatus(String status) {
//     if (status == null || status.equalsIgnoreCase("All")) {
//         return repo.findAll();
//     }
//     return repo.findByStatusIgnoreCase(status);
// }

public List<LoanApplication> getAllApplications(String status) {
    if (status == null) {
        return repo.findAll();
    }
    return repo.findByStatus(status);
}



    public LoanApplication createApplication(LoanApplication application) {
        if (application.getLoanAmount() < 1000 || application.getLoanAmount() > 50000) {
            throw new ValidationException("Loan amount must be between $1,000 and $50,000");
        }
        return repo.save(application);
    }

    // public List<LoanApplication> getAllApplications(String status) {
    //     return (status == null) ? repo.findAll() : repo.findByStatus(status);
    // }

    public LoanApplication getApplicationById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with ID: " + id));
    }

    public LoanApplication updateApplicationStatus(Long id, String status, String rejectionReason) {
        LoanApplication app = getApplicationById(id);

        if (!"Approved".equalsIgnoreCase(status) && !"Rejected".equalsIgnoreCase(status)) {
            throw new ValidationException("Invalid status. Must be Approved or Rejected");
        }

        if ("Rejected".equalsIgnoreCase(status) && (rejectionReason == null || rejectionReason.isBlank())) {
            throw new ValidationException("Rejection reason is required for Rejected status");
        }

        app.setStatus(status);
        app.setRejectionReason("Rejected".equalsIgnoreCase(status) ? rejectionReason : null);

        return repo.save(app);
    }
}
