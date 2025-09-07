package com.sai.portfolio.model;

import java.util.List;

public record Experience(
  String company,
  String title,
  String location,
  String start,
  String end,
  List<String> bullets
) {}
