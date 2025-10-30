package com.example.snippet.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.snippet.Model.Snippet;
import com.example.snippet.Repository.SnippetRepository;

@Service
public class SnippetService {
    @Autowired
    private SnippetRepository repo;

    public List<Snippet> getAll() { return repo.findAll(); }
    public Snippet addSnippet(Snippet s) { return repo.save(s); }
    public void deleteSnippet(Long id) { repo.deleteById(id); }
    public Snippet updateSnippet(Long id, Snippet s) {
        s.setId(id);
        return repo.save(s);
    }
}
