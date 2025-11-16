package com.example.java_todo_application.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.java_todo_application.model.ToDoModel;
import com.example.java_todo_application.model.UserModel;

import java.util.List;

@Repository
public interface ToDoRepository extends JpaRepository<ToDoModel, Long> {

    List<ToDoModel> findByUser(UserModel user);

}
