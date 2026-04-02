"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSmallSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Story",
          id: "story",
        },
        {
          name: "Location",
          id: "location",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lemmon Street Tacos"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      title="LEMMON STREET TACOS"
      description="Dallas’ premium 24-hour taco destination."
      buttons={[
        {
          text: "View Signature Menu",
          href: "#menu",
        },
        {
          text: "Order Direct",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/flat-lay-tacos-frame-with-copy-space_23-2148629358.jpg?_wi=1"
      imageAlt="Premium Birria Taco"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/restaurant-hall-with-round-square-tables-some-chairs-plants_140725-8030.jpg",
          alt: "Guest 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-tomatoes-avocados-peppers-tray_23-2148685368.jpg",
          alt: "Guest 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-tattoos-makes-barbecue-grill-meat-outdoors_1321-1046.jpg",
          alt: "Guest 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-dried-pineapple-rings-with-dried-kiwis-apples-dark-grey-surface-fruit-dry-sweet-sugar-candy_140725-53076.jpg",
          alt: "Guest 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/sausages-mustard-beer_140725-10103.jpg",
          alt: "Guest 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "24/7 SERVICE",
        },
        {
          type: "text",
          text: "AUTHENTIC BIRRIA",
        },
        {
          type: "text",
          text: "DALLAS LEGEND",
        },
        {
          type: "text",
          text: "HANDCRAFTED FLAVOR",
        },
        {
          type: "text",
          text: "PREMIUM INGREDIENTS",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Birria Tacos",
          price: "$14.99",
          imageSrc: "http://img.b2bpic.net/free-photo/sausages-mustard-beer_140725-10103.jpg?_wi=1",
          imageAlt: "Birria Tacos",
        },
        {
          id: "2",
          name: "Trompo Tacos",
          price: "$12.99",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-mexican-food-with-nachos_23-2148614388.jpg?_wi=1",
          imageAlt: "Trompo Tacos",
        },
        {
          id: "3",
          name: "Quesabirrias",
          price: "$15.99",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-delicious-taco_23-2151048001.jpg?_wi=1",
          imageAlt: "Quesabirrias",
        },
        {
          id: "4",
          name: "Asada Tacos",
          price: "$13.99",
          imageSrc: "http://img.b2bpic.net/free-photo/man-tattoos-makes-barbecue-grill-meat-outdoors_1321-1046.jpg",
          imageAlt: "Asada Tacos",
        },
        {
          id: "5",
          name: "Consommé Cup",
          price: "$5.99",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tomatoes-avocados-peppers-tray_23-2148685368.jpg?_wi=1",
          imageAlt: "Consommé",
        },
      ]}
      title="Signature Menu"
      description="Handcrafted Mexican street flavor, elevated."
    />
  </div>

  <div id="story" data-section="story">
      <FeatureCardNine
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: 1,
          title: "24/7 Availability",
          description: "Always here when cravings strike.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/restaurant-hall-with-round-square-tables-some-chairs-plants_140725-8030.jpg?_wi=1",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tomatoes-avocados-peppers-tray_23-2148685368.jpg?_wi=2",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-tacos-frame-with-copy-space_23-2148629358.jpg?_wi=2",
          imageAlt: "luxury food photography taco",
        },
      ]}
      showStepNumbers={false}
      title="Authentic Spirit"
      description="Rooted in traditional Mexican culinary art, Lemmon Street Tacos brings the soul of late-night Dallas to life. We don't just cook—we craft experiences."
    />
  </div>

  <div id="reviews" data-section="reviews">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Amazing",
          quote: "Best birria tacos in Dallas",
          name: "Sarah J.",
          role: "Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/sausages-mustard-beer_140725-10103.jpg?_wi=2",
          imageAlt: "birria taco macro shot",
        },
        {
          id: "2",
          title: "Perfect",
          quote: "Perfect late-night tacos",
          name: "Marcus R.",
          role: "Regular",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-delicious-mexican-food-with-nachos_23-2148614388.jpg?_wi=2",
          imageAlt: "trompo tacos gourmet",
        },
        {
          id: "3",
          title: "Strong",
          quote: "One of the strongest taco spots on Lemmon Ave",
          name: "David K.",
          role: "Critic",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-delicious-taco_23-2151048001.jpg?_wi=2",
          imageAlt: "quesabirria dipping in broth",
        },
        {
          id: "4",
          title: "Love it",
          quote: "The quesabirria is legendary.",
          name: "Elena M.",
          role: "Local",
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-hall-with-round-square-tables-some-chairs-plants_140725-8030.jpg?_wi=2",
          imageAlt: "modern taqueria interior",
        },
        {
          id: "5",
          title: "Unmatched",
          quote: "The atmosphere and food are top tier.",
          name: "Julian V.",
          role: "Food Blogger",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-tomatoes-avocados-peppers-tray_23-2148685368.jpg?_wi=3",
          imageAlt: "fresh ingredients macro shot",
        },
      ]}
      title="What Guests Say"
      description="Authentic feedback from our community."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <MetricCardSeven
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          value: "100%",
          title: "Authentic",
          items: [
            "Fresh ingredients",
            "Traditional recipes",
          ],
        },
        {
          id: "2",
          value: "24/7",
          title: "Service",
          items: [
            "Always open",
            "Ready to serve",
          ],
        },
        {
          id: "3",
          value: "Local",
          title: "Dallas Pride",
          items: [
            "Heart of Lemmon",
            "Community focused",
          ],
        },
      ]}
      title="The Atmosphere"
      description="A glimpse into the Lemmon Street vibe."
    />
  </div>

  <div id="location" data-section="location">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="Visit Us"
      title="4422 Lemmon Ave B, Dallas, TX 75219"
      description="Open 24 hours. Call us at +1 972-913-4780."
      buttonText="Get Directions"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Order Now",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Instagram",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Lemmon Street Tacos"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
