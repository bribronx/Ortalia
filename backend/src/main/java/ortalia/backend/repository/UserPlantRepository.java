package ortalia.backend.repository;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import ortalia.backend.model.UserPlant;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserPlantRepository extends JpaRepository<UserPlant, Long> {

    @EntityGraph(attributePaths = { "plant" })
    List<UserPlant> findByUserIdOrderByIdAsc(Long userId);

    @EntityGraph(attributePaths = { "plant" })
    Optional<UserPlant> findByUserIdAndPlantId(Long userId, Long plantId);
}
