package com.example.java_todo_application.controller;

import com.example.java_todo_application.dto.TodoRequest;
import com.example.java_todo_application.model.ToDoModel;
import com.example.java_todo_application.model.UserModel;
import com.example.java_todo_application.repository.ToDoRepository;
import com.example.java_todo_application.repository.UserRepository;
import com.example.java_todo_application.config.JwtService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin
public class ToDoController {

    @Autowired
    private ToDoRepository todoRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtService jwtService;

    private UserModel getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        return userRepository.findByEmail(email).orElse(null);
    }

    @PostMapping
    public ResponseEntity<?> createTodo(@RequestBody TodoRequest request, Authentication authentication) {

        UserModel user = getCurrentUser(authentication);

        ToDoModel todo = new ToDoModel();
        todo.setTitle(request.getTitle());
        todo.setDescription(request.getDescription());
        todo.setCompleted(request.isCompleted());
        todo.setUser(user);

        todoRepository.save(todo);

        return ResponseEntity.ok(todo);
    }

    @GetMapping
    public ResponseEntity<?> getTodos(Authentication authentication) {

        UserModel user = getCurrentUser(authentication);

        List<ToDoModel> todos = todoRepository.findByUser(user);

        return ResponseEntity.ok(todos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getTodo(@PathVariable Long id, Authentication authentication) {

        UserModel user = getCurrentUser(authentication);

        ToDoModel todo = todoRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(user.getId()))
                .orElse(null);

        if (todo == null) {
            return ResponseEntity.status(404).body("Todo not found");
        }

        return ResponseEntity.ok(todo);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTodo(@PathVariable Long id,
            @RequestBody TodoRequest request,
            Authentication authentication) {

        UserModel user = getCurrentUser(authentication);

        ToDoModel todo = todoRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(user.getId()))
                .orElse(null);

        if (todo == null) {
            return ResponseEntity.status(404).body("Todo not found");
        }

        todo.setTitle(request.getTitle());
        todo.setDescription(request.getDescription());
        todo.setCompleted(request.isCompleted());

        todoRepository.save(todo);

        return ResponseEntity.ok(todo);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTodo(@PathVariable Long id, Authentication authentication) {

        UserModel user = getCurrentUser(authentication);

        ToDoModel todo = todoRepository.findById(id)
                .filter(t -> t.getUser().getId().equals(user.getId()))
                .orElse(null);

        if (todo == null) {
            return ResponseEntity.status(404).body("Todo not found");
        }

        todoRepository.delete(todo);

        return ResponseEntity.ok("Todo deleted");
    }
}
