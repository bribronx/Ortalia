package ortalia.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;

@Data
@Entity
@Table(name = "user_plants")
public class UserPlant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plant_id", nullable = false)
    private Plant plant;

    @Column(name = "custom_watering_interval_days")
    private Integer customWateringIntervalDays;

    @Column(name = "last_watered_at")
    private LocalDate lastWateredAt;

    @Transient
    public int getEffectiveWateringIntervalDays() {
        if (customWateringIntervalDays != null && customWateringIntervalDays > 0) {
            return customWateringIntervalDays;
        }
        return plant.getDefaultWateringIntervalDays();
    }

    @Transient
    public LocalDate getNextWateringDate() {
        if (lastWateredAt == null) {
            return LocalDate.now();
        }
        return lastWateredAt.plusDays(getEffectiveWateringIntervalDays());
    }

    @Transient
    public boolean isNeedsWatering() {
        return !getNextWateringDate().isAfter(LocalDate.now());
    }

}
