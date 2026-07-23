import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { Specialties } from './components/specialties/specialties';
import { WhyChoose } from './components/why-choose/why-choose';
import { Testimonials } from './components/testimonials/testimonials';
import { About } from './components/about/about';
import { UrgencyCta } from './components/urgency-cta/urgency-cta';
import { Blog } from './components/blog/blog';
import { Footer } from './components/footer/footer';
import { ContactModal } from './components/contact-modal/contact-modal';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Services,
    Specialties,
    WhyChoose,
    Testimonials,
    About,
    UrgencyCta,
    Blog,
    Footer,
    ContactModal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
