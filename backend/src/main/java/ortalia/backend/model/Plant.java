package ortalia.backend.model;
import java.time.LocalDate;
import org.hibernate.annotations.Type;
import io.hypersistence.utils.hibernate.type.range.Range;
import io.hypersistence.utils.hibernate.type.range.PostgreSQLRangeType;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "plants")
public class Plant {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String scientificName;

    @Column(nullable = false)
    private String family;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private String habitat;

    @Column(nullable = false)
    private Integer defaultWateringIntervalDays;

    @Column(nullable = false)
    private String soilType;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "daterange", nullable = false)
    private Range<LocalDate> sowingPeriod;

    @Column(nullable = false)
    private String sunlightRequirements;

    @Column(nullable = false)
    private String fertilizerRequirements;

    @Column(nullable = false)
    private String pestControlMethods;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "int4range", nullable = false)
    private Range<Integer> temperatureRequirements;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "int4range", nullable = false)
    private Range<Integer> humidityRequirements;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "daterange", nullable = false)
    private Range<LocalDate> floweringPeriod;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "daterange", nullable = false)
    private Range<LocalDate> fruitPeriod;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "int4range", nullable = false)
    private Range<Integer> height;

    @Type(PostgreSQLRangeType.class)
    @Column(columnDefinition = "int4range", nullable = false)
    private Range<Integer> width;

    @Column(nullable = false)
    private String color;

    
}
