package com.sai.portfolio.model;

import java.util.List;

public record Profile(
  String name,
  String title,
  String email,
  String phone,
  String location,
  String summary,
  List<String> achievements,
  List<Skill> skills,
  List<Experience> experience,
  List<Project> projects,
  List<String> links
) {}
