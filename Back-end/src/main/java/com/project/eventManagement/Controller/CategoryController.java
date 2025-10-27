package com.project.eventManagement.Controller;

import com.project.eventManagement.Model.Category;
import com.project.eventManagement.Service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CategoryController {

    @Autowired
    private CategoryService service;


    @GetMapping("/categories")
   public List<Category> getAllCategory() {
       return service.getAllCategory();
   }

   @PreAuthorize("hasAuthority('ADMIN')")
   @PostMapping("/categories")
   public Category addCategory(@RequestBody Category category){
       return service.addCategory(category);
   }

   @PreAuthorize("hasAuthority('ADMIN')")
   @PutMapping("/categories")
   public Category updateCategory(@RequestBody Category category) {
       return service.updateCategory(category);
   }

   @PreAuthorize("hasAuthority('ADMIN')")
   @DeleteMapping("/categories/{id}")
   public void deleteCategory(@PathVariable Long id){
       service.deleteCategory(id);
   }

}
