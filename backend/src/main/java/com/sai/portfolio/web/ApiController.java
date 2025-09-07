package com.sai.portfolio.web;

import com.sai.portfolio.model.*;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.*;

@RestController
public class ApiController {
  @GetMapping("/api/profile")
  public Profile profile() {
    return new Profile(
      "Sai Venkata Satish Pilla",
      "Software Developer (React / React Native)",
      "saivenkatasatishpilla@gmail.com",
      "+91 9014924945",
      "Hyderabad, India",
      "Front-end focused dev with ~1.3 years experience building scalable, responsive, visually engaging apps across web and mobile.",
      List.of("Solved 200+ LeetCode problems"),
      List.of(
        new Skill("Languages", List.of("Java", "JavaScript", "HTML", "CSS")),
        new Skill("Frameworks", List.of("React.js", "React Native", "Redux", "Spring Boot", "Jest")),
        new Skill("Core", List.of("DSA", "SQL / NoSQL", "OOP")),
        new Skill("Tools", List.of("GitHub", "Docker", "Swagger", "Postman", "OAuth"))
      ),
            List.of(
                    new Experience(
                            "La Trandasys",
                            "Software Engineer Trainee",
                            "Visakhapatnam, India",
                            "Oct 2024",
                            "Present",
                            List.of(
                                    "Developed and maintained a financial data mobile application for U.S.-based companies using React Native.",
                                    "Implemented key financial features including displaying income statements, balance sheets, cash flow statements, dividend details, and company ratios.",
                                    "Built interactive candlestick and line charts with support for day-wise, weekly, monthly, and yearly views.",
                                    "Integrated real-time news features, delivering both company-specific and general market news.",
                                    "Implemented OAuth authentication with Google, Facebook, and email/password login options to enhance security and user experience.",
                                    "Collaborated closely with cross-functional teams to deliver pixel-perfect, responsive, and scalable mobile solutions."
                            )
                    ),
                    new Experience(
                            "Mantra Technologies",
                            "Software Engineer Trainee",
                            "Hyderabad, India",
                            "Feb 2024",
                            "Sep 2024",
                            List.of(
                                    "Developed and maintained React JS web applications, collaborating closely with the backend team to integrate front-end components with server-side APIs.",
                                    "Participated in debugging and troubleshooting issues reported by testers, ensuring quick resolution and high-quality product delivery.",
                                    "Utilized tools like Postman and Swagger to test and verify API endpoints, contributing to seamless backend and frontend integration."
                            )
                    )
            )
,
      List.of(
        new Project("Bus Ticket Booking", "JavaScript, TailwindCSS, MySQL, Spring Boot", "https://bee-bus.vercel.app/", "Seat selection, booking and payments"),
        new Project("Daily News", "React.js, REST API", "https://news-app-peach-two.vercel.app/", "Real-time news app focused on speed and accessibility")
      ),
      List.of(
        "https://linkedin.com/in/sai-venkata-satish-pilla",
        "https://github.com/satish6664"
      )
    );
  }
}
