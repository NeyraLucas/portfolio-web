import { Component } from '@angular/core';
import { Skills } from "./skills/skills";
import { Footer } from "./footer/footer";
import { Projects } from "./projects/projects";
import { AboutMe } from "./about-me/about-me";
import { Hero } from "./hero/hero";
import { Navbar } from "../../shared/navbar/navbar";
import { Experience } from "./experience/experience";

@Component({
  selector: 'app-portfolio',
  imports: [Skills, Footer, Projects, AboutMe, Hero, Navbar, Experience],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {

}
