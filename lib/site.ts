export const site = {
  firstName: "Saketh",
  lastName: "Pabolu",
  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  description:
    "Software Engineer 2 at Microsoft OCTO. M.Eng. Computer Science, Cornell University.",
  metaDescription:
    "Saketh Pabolu is a Software Engineer 2 at Microsoft OCTO who builds AI-driven, customer-obsessed products at scale.",
  url: "https://sakethpabolu.com",
  profileImage: "/assets/img/prof_pic.jpg",
  email: "smp382@cornell.edu",
  github: "https://github.com/spabolu",
  linkedin: "https://www.linkedin.com/in/spabolu/",
  // Not currently rendered — re-add an entry to components/social-links.tsx to show it.
  resume:
    "https://docs.google.com/document/d/1UhFOIKYlE_-ZThuOYKZxQH2VKfLVRsSe/edit?usp=sharing&ouid=100114066884170849503&rtpof=true&sd=true",
} as const;
