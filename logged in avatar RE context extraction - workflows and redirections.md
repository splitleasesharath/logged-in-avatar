COMPREHENSIVE WORKFLOW GUIDE  
Logged In Avatar Reusable Element \- Split Lease App

Date: November 18, 2025  
Total Workflows: 34

═══════════════════════════════════════════════════════════

TABLE OF CONTENTS

1. Overview  
2. 2\. Navigation Workflows (Click Events)  
3. 3\. User-Specific Conditional Workflows  
4. 4\. Utility Workflows  
5. 5\. Page Load Workflows  
6. 6\. Detailed Workflow Breakdown

═══════════════════════════════════════════════════════════

1. OVERVIEW

The Logged In Avatar reusable element contains the dropdown menu that appears when a logged-in user clicks their profile avatar. This element serves as the primary navigation hub for authenticated users and contains 34 workflows that handle:

- Navigation to different pages based on user type (Host vs Guest)  
- \- Conditional routing based on user data (listings count, house manual count, etc.)  
- \- UI interactions (showing/hiding dropdowns)  
- \- Page initialization  
- \- Login email functionality

KEY USER TYPES:

- HOST: Users who have spaces available to rent (Current User’s Type \- User Signup is A Host OR Current User’s Account \- Host / Landlord’s House exists)  
- \- GUEST: Users who would like to rent a space (Current User’s Type \- User Signup is A Guest)

═══════════════════════════════════════════════════════════

2. NAVIGATION WORKFLOWS (CLICK EVENTS)

These workflows are triggered when users click on menu items in the dropdown. Each workflow typically follows this pattern:

1. Hide the GFocus profileDropdown  
2. 2\. Navigate to the appropriate page based on user type/conditions

───────────────────────────────────────────────────────────

2.1 G: House manuals and visits is clicked

TRIGGER: When element G: House manuals and visits is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to host house manual  
  Condition: Current User’s Type \- User Signup is not A Guest AND Current User’s Account \- Host / Landlord’s House manuals:count is 1  
    
Step 3: Terminate this workflow  
  Condition: Same as Step 2  
    
Step 4: Trigger go to host overview HOSTS with or without HMs  
  Condition: Current User’s Type \- User Signup is not A Guest  
    
Step 5: Terminate this workflow  
  Condition: Same as Step 4  
    
Step 6: Trigger go to guest house manual  
  Condition: Current User’s Type \- User Signup is A Guest

PURPOSE: Routes users to house manuals section. Hosts with exactly 1 manual go directly to that manual, hosts with 0 or multiple manuals go to overview, guests go to guest house manual page.

───────────────────────────────────────────────────────────

2.2 G: messages is clicked

TRIGGER: When element G: messages is clicked

WORKFLOW STEPS:

Step 1: Go to page messaging Only thread  
  Condition: Current User’s Chat \- Threads:count is 1  
    
Step 2: Go to page messaging NO THREAD sending  
  Condition: Current User’s Chat \- Threads:count \< 1 OR Current User’s Chat \- Threads:count \> 1

PURPOSE: Navigates to messaging interface. If user has exactly 1 thread, opens that thread directly. Otherwise, opens general messaging page.

───────────────────────────────────────────────────────────

2.3 G: Referral is clicked

TRIGGER: When element G: Referral is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Show P: Referral menu

PURPOSE: Shows the referral menu popup to allow users to refer others to the platform.

───────────────────────────────────────────────────────────

2.4 G: Rental Application is clicked

TRIGGER: When element G: Rental Application is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to account page  
  Condition: Current User’s Type \- User Signup is A Host  
    
Step 3: Terminate this workflow  
  Condition: Same as Step 2  
    
Step 4: Trigger go to rental app page (copy)  
  Condition: Current User’s Type \- User Signup is A Guest  
    
Step 5: Terminate this workflow  
  Condition: Same as Step 4

PURPOSE: Routes to appropriate application page. Hosts go to account page, guests go to rental application page.

───────────────────────────────────────────────────────────

2.5 G: Reviews section is clicked

TRIGGER: When element G: Reviews section is clicked

WORKFLOW STEPS:

Step 1: Go to page reviews-overview

PURPOSE: Simple navigation to the reviews overview page for all users.

───────────────────────────────────────────────────────────

2.6 G: top nav is clicked

TRIGGER: When element G: top nav is clicked

WORKFLOW STEPS:

Step 1: Show GFocus profileDropdown

PURPOSE: Displays the dropdown menu when user clicks on their avatar.

───────────────────────────────────────────────────────────

2.7 G: Virtual Meetings is clicked (GUEST VERSION)

TRIGGER: When element G: Virtual Meetings is clicked  
CONDITION: Current User’s Type \- User Signup is A Guest

WORKFLOW STEPS:

Step 1: Trigger go to page guest dashboard (copy)

PURPOSE: Guest-specific workflow that routes to guest dashboard when clicking Virtual Meetings.

───────────────────────────────────────────────────────────

2.8 G: Virtual Meetings is clicked (HOST VERSION)

TRIGGER: When element G: Virtual Meetings is clicked  
CONDITION: Current User’s Type \- User Signup is A Host

WORKFLOW STEPS:

Step 1: Trigger go to host overview

PURPOSE: Host-specific workflow that routes to host overview when clicking Virtual Meetings.

───────────────────────────────────────────────────────────

2.9 G:My Favorites is clicked

TRIGGER: When element G:My Favorites is clicked

WORKFLOW STEPS:

Step 1: Go to page favorite-listings

PURPOSE: Navigates to user’s favorited listings page.

───────────────────────────────────────────────────────────

2.10 G:My Leases is clicked

TRIGGER: When element G:My Leases is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to guest leases page (copy)  
  Condition: Current User’s Type \- User Signup is A Guest  
    
Step 3: Terminate this workflow  
  Condition: Same as Step 2  
    
Step 4: Trigger go to host leases page (copy)  
  Condition: Current User’s Type \- User Signup is A Host  
    
Step 5: Terminate this workflow  
  Condition: Same as Step 4

PURPOSE: Routes to leases page based on user type. Guests see their rented leases, hosts see their properties’ leases.

───────────────────────────────────────────────────────────

2.11 G:My Listings is clicked

TRIGGER: When element G:My Listings is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to host overview MORE than 1 listing  
  Condition: Current User’s Account \- Host / Landlord’s Listings:count \> 1  
    
Step 3: Terminate this workflow  
  Condition: Same as Step 2  
    
Step 4: Trigger go to host overview NO listings  
  Condition: Current User’s Account \- Host / Landlord’s Listings:count is 0  
    
Step 5: Terminate this workflow  
  Condition: Same as Step 4  
    
Step 6: Trigger go to host dashboard  
  Condition: Current User’s Account \- Host / Landlord’s Listings:filtered:count is 1  
    
Step 7: Terminate this workflow  
  Condition: Same as Step 6

PURPOSE: Complex conditional routing for hosts based on listing count:

- Multiple listings (\>1): Go to host overview to see all listings  
- \- No listings (0): Go to host overview (empty state)  
- \- Exactly 1 listing: Go directly to that listing’s dashboard

───────────────────────────────────────────────────────────

2.12 G:My Profile is clicked

TRIGGER: When element G:My Profile is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to account page

PURPOSE: Navigates to user’s account/profile page.

───────────────────────────────────────────────────────────

2.13 G:My proposals is clicked

TRIGGER: When element G:My proposals is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to host proposals page (copy)

PURPOSE: Navigates to proposals page where hosts can view booking proposals.

───────────────────────────────────────────────────────────

2.14 G:My proposals suggested is clicked

TRIGGER: When element G:My proposals suggested is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Trigger go to page guest dashboard (copy)

PURPOSE: Navigates to guest dashboard where guests can see suggested proposals.

───────────────────────────────────────────────────────────

2.15 G:Sign Out is clicked

TRIGGER: When element G:Sign Out is clicked

WORKFLOW STEPS:

Step 1: Hide GFocus profileDropdown

Step 2: Log the user out

Step 3: Go to page index

PURPOSE: Logs out the current user and redirects to home page.

═══════════════════════════════════════════════════════════

3. NAVIGATION HELPER WORKFLOWS

These are reusable navigation workflows triggered by other workflows to keep code DRY (Don’t Repeat Yourself).

───────────────────────────────────────────────────────────

3.1 go to account page

Navigates to the user’s account page.

───────────────────────────────────────────────────────────

3.2 go to guest house manual

Navigates to guest’s house manual view.

───────────────────────────────────────────────────────────

3.3 go to guest leases page (copy)

Navigates to guest’s leases page showing their active rentals.

───────────────────────────────────────────────────────────

3.4 go to host dashboard

Navigates to the host’s main listing dashboard (typically when they have 1 listing).

───────────────────────────────────────────────────────────

3.5 go to host house manual

Navigates to host’s house manual management page (when they have exactly 1 manual).

───────────────────────────────────────────────────────────

3.6 go to host leases page (copy)

Navigates to host’s leases page showing all leases for their properties.

───────────────────────────────────────────────────────────

3.7 go to host overview

Navigates to host overview page showing all their listings.

───────────────────────────────────────────────────────────

3.8 go to host proposals page (copy)

Navigates to host’s proposals page where they review booking requests.

───────────────────────────────────────────────────────────

3.9 go to page guest dashboard (copy)

Navigates to guest’s main dashboard.

───────────────────────────────────────────────────────────

3.10 go to rental app page (copy)

Navigates to rental application page for guests.

───────────────────────────────────────────────────────────

3.11 go to self listing

Navigates to a specific listing page (likely the host’s own listing).

═══════════════════════════════════════════════════════════

4. UTILITY WORKFLOWS

───────────────────────────────────────────────────────────

4.1 Alerts general

PURPOSE: Handles general alert notifications for the user.

───────────────────────────────────────────────────────────

4.2 openListingFlow

PURPOSE: Opens/initiates a listing creation or viewing flow.

───────────────────────────────────────────────────────────

4.3 send\_login\_email

PURPOSE: Sends login verification email to users.

═══════════════════════════════════════════════════════════

5. PAGE LOAD WORKFLOWS

───────────────────────────────────────────────────────────

5.1 Page is loaded

TRIGGER: When page is loaded  
CONDITION: Current User’s is usability tester… (Disabled)

STATUS: Currently disabled

PURPOSE: Was likely used for usability testing initialization.

═══════════════════════════════════════════════════════════

6. KEY CONDITIONAL LOGIC PATTERNS

The workflows use several consistent conditional patterns:

USER TYPE DETECTION:

- Current User’s Type \- User Signup is A Host  
- \- Current User’s Type \- User Signup is A Guest    
- \- Current User’s Type \- User Signup is not A Guest

DATA COUNT CONDITIONS:

- Current User’s Account \- Host / Landlord’s Listings:count \> 1  
- \- Current User’s Account \- Host / Landlord’s Listings:count is 0  
- \- Current User’s Account \- Host / Landlord’s House manuals:count is 1  
- \- Current User’s Chat \- Threads:count is 1

WORKFLOW PATTERNS:

1. Hide dropdown first  
2. 2\. Check user type or data conditions  
3. 3\. Route to appropriate page  
4. 4\. Terminate workflow if condition met (to prevent further steps)

═══════════════════════════════════════════════════════════

7\. MIGRATION RECOMMENDATIONS FOR NO-CODE PLATFORM

When migrating this element to a no-code platform, ensure:

1. CONDITIONAL VISIBILITY: The element should show different menu items based on user type (Host vs Guest)  
2. SMART ROUTING: Implement the same intelligent routing logic:  
3.    \- Direct navigation when user has single item (1 manual, 1 listing, 1 thread)  
4.    \- Overview/list view when user has 0 or multiple items  
5.      
6. 3\. USER TYPE CHECKS: Maintain strict user type checking throughout all navigation flows

4\. WORKFLOW TERMINATION: Ensure conditional flows stop executing after successful condition match

5\. DROPDOWN BEHAVIOR: Always hide dropdown before navigating

6\. DATA-DRIVEN NAVIGATION: Navigation decisions based on:

- User signup type (Host/Guest)  
-    \- Count of user’s listings  
-    \- Count of user’s house manuals  
-    \- Count of user’s chat threads  
-    \- Filtered vs unfiltered data counts  
7. SEPARATE WORKFLOWS: Maintain separate workflows for same elements when conditions differ significantly (e.g., two Virtual Meetings workflows)

═══════════════════════════════════════════════════════════

END OF COMPREHENSIVE WORKFLOW GUIDE