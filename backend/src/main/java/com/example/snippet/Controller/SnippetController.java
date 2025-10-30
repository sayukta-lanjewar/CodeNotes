package com.example.snippet.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.snippet.Model.Snippet;
import com.example.snippet.Service.SnippetService;

@RestController
@RequestMapping("/api/snippets")
@CrossOrigin(origins = "http://localhost:3000")
public class SnippetController {
    @Autowired
    private SnippetService service;

    @GetMapping
    public List<Snippet> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Snippet add(@RequestBody Snippet s) {
        return service.addSnippet(s);
    }

    @PutMapping("/{id}")
    public Snippet update(@PathVariable Long id, @RequestBody Snippet s) {
        return service.updateSnippet(id, s);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteSnippet(id);
    }
}
