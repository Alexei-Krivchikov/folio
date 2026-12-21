# folio

Alexei Krivchikov's personal portfolio and lab: a site that shows recruiters and hiring engineers who he is, what he has built, and how to reach him. Headings are written for a recruiter scanning the page; the text under them for an engineer reading it.

## Language

### Site

**folio**:
The portfolio site itself, and also one of its own Personal projects.
_Avoid_: portfolio site, website

**Section**:
One block of the home page (Hero, Projects, About, Experience, Contact), in that order. The stack of tools Alexei works with is part of About, not a Section of its own.
_Avoid_: block, screen

**Header**:
The floating rounded pill at the top of the viewport with the name and links to the Sections, shown once Hero has scrolled off.
_Avoid_: navbar, top bar

**Nav overlay**:
The full-screen mobile menu opened from the Header.
_Avoid_: drawer, burger menu

**Active section**:
The Section the Header marks as the visitor's current one. It follows where the visitor has scrolled, except right after they follow a link to a Section: then that Section is the Active section until they scroll away, even when the page cannot scroll far enough to bring it to the top.
_Avoid_: current section, highlighted link

**Signature moment**:
The one dominant visual piece of the Hero that a visitor sees in the first seconds and that sets the impression of the whole site.
_Avoid_: hero effect, hero animation, wow element

**Fluid Cursor**:
The warm smoke trail behind the Hero content. On desktop it follows the pointer inside the Hero and plays an automatic vortex while the pointer rests; on touch devices it plays the automatic vortex on its own.

**Poster**:
The static gradient shown in the Hero when motion is disabled or unavailable. It stays hidden when the Fluid Cursor trail fades between movements.
_Avoid_: fallback image, background image

**Lab**:
A separate area for animation and 3D experiments, planned after the MVP.
_Avoid_: playground, sandbox

**MVP**:
The first public version: all home page Sections including Projects with Case studies, working Hero calls to action, polish (navigation, Stack logos, mobile, OG image, favicon), deployed.
_Avoid_: v1, first release

### Work

**Project**:
A piece of work shown in the Projects Section; either a Commercial project or a Personal project.
_Avoid_: work item, portfolio item

**Commercial project**:
A product built as part of employment at the Employer, shown under NDA: its name, public landing page, Alexei's role, stack, and what he built are described in words; no source code or internal details.
_Avoid_: client project, NDA project

**Personal project**:
A Project Alexei built on his own, with public code and, where deployed, a live demo.
_Avoid_: pet project, side project

**Featured project**:
The first Project by its order, shown wider than the others at the top of the Projects Section. It is chosen by position, never by name, so reordering Projects changes which one is featured.
_Avoid_: hero project, main project, pinned project

**Employer**:
The company Alexei works for, which also owns the Commercial project (currently Anthill).
_Avoid_: client, customer, company

**Case study**:
A dedicated page for one Project, opened from its card, that explains what the project is, its technologies, and links to code and the live site where they exist.
_Avoid_: project page, project details
