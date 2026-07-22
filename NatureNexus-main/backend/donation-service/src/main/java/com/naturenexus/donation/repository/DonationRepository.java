package com.naturenexus.donation.repository;

import com.naturenexus.donation.model.Donation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {

    List<Donation> findByDonorUsernameOrderByCreatedAtDesc(String username);

    long countByStatus(String status);

    @Query("SELECT SUM(d.amount) FROM Donation d WHERE d.status = 'SUCCEEDED'")
    BigDecimal sumSucceededAmount();

    @Query("SELECT COUNT(DISTINCT d.donorUsername) FROM Donation d WHERE d.status = 'SUCCEEDED'")
    long countDistinctDonors();

    @Query("""
        SELECT d.donorUsername, SUM(d.amount) as total
        FROM Donation d WHERE d.status = 'SUCCEEDED'
        GROUP BY d.donorUsername
        ORDER BY total DESC
        LIMIT 10
    """)
    List<Object[]> findTopDonors();

    List<Donation> findByCategoryIdOrderByCreatedAtDesc(String categoryId);
}
