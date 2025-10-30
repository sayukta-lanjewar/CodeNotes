package com.example.snippet.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.snippet.Model.Snippet;

public interface SnippetRepository extends JpaRepository<Snippet, Long>{
    List<Snippet> findByLanguage(String language);
    List<Snippet> findByTitleContaining(String title);
}
