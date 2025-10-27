package com.project.eventManagement.Controller;

import com.project.eventManagement.Model.Favorite;
import com.project.eventManagement.Service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * @author LENOVO
 **/
@RestController
@RequestMapping("/api")
public class FavoriteController {


    @Autowired
    private FavoriteService service;

    @PreAuthorize("hasAuthority('USER')")
    @GetMapping("/favorites")
    public List<Favorite> getFavorites() {
        return service.getAllFavorites();

    }

    @PreAuthorize("hasAuthority('USER')")
    @PostMapping("/favorites")
    public Favorite addFavorite(@RequestBody Favorite favorite) {
        return service.addFavorite(favorite);
    }

    @PreAuthorize("hasAuthority('USER')")
    @DeleteMapping("/favorites/{id}")
    public void deleteFavorite(@PathVariable Long id) {
        service.deleteFavorite(id);
    }
}
