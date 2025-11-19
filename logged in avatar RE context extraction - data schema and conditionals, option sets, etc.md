LOGGED IN HEADER AVATAR \- REUSABLE ELEMENT  
COMPREHENSIVE MIGRATION GUIDE

\===========================================

1. OVERVIEW  
2. \===========================================

The “Logged In Header Avatar” reusable element is a dropdown menu system that appears when a logged-in user clicks their profile avatar. It contains a Group Focus (GF: profileDropdown) that displays various navigation options based on user type and application state.

\===========================================  
2\. DATA SCHEMA  
\===========================================

PRIMARY DATA TYPES USED:

- User (Current User)  
- \- Proposals List  
- \- Listings  
- \- Virtual Meetings  
- \- House Manuals  
- \- Leases  
- \- Favorite Listings  
- \- Messages/Chat Threads  
- \- Rental Applications  
- \- Reviews

USER FIELDS REFERENCED:

- Type \- User Signup (Option Set: User Type)  
- \- Account \- Host/Landlord  
- \- Proposals List  
- \- Chat \- Threads  
- \- Listings

\===========================================

3. MENU STRUCTURE  
4. \===========================================

The dropdown menu contains the following items (in order):

1. My Profile  
2. 2\. My Proposals (with notification badge)  
3. 3\. Suggested Proposal  
4. 4\. My Listings (with notification badge)  
5. 5\. Virtual Meetings (with notification badge)  
6. 6\. House manuals & Visits  
7. 7\. My Leases (with notification badge)  
8. 8\. My Favorite Listings (with notification badge)  
9. 9\. Messages (with notification badge \- RED)  
10. 10\. Rental Application  
11. 11\. Reviews Manager  
12. 12\. Referral  
13. 13\. Sign Out

\===========================================  
4\. GROUP FOCUS CONFIGURATION  
\===========================================

Element: GF: profileDropdown  
Type: Group Focus  
Reference element: G: Profile Image  
Offset top: 11  
Offset left: \-200  
Type of content: (not specified \- uses default)  
Style: Card \- Outset Soft (Overridden)

APPEARANCE SETTINGS:

- Background style: Flat color  
- \- Background color: Primary contrast (\#FFFFFF)  
- \- Border style: Solid, all borders, Roundness: 10  
- \- Border color: Heading Color (\#000000)  
- \- Shadow style: Outset

\===========================================  
5\. CONDITIONALS BY MENU ITEM  
\===========================================

5.1 G:MY PROFILE  
Conditionals (3):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: This URL contains profile  
  \- This element is visible

- WHEN: This Group is hovered  
-   \- Background color: \#CAC8C8

5.2 G:MY PROPOSALS  
Conditionals (5):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: Current User’s Type \- User Signup is A Host (I have a space available to rent)  
  \- This element is visible

- WHEN: Current User’s Type \- User Signup is Trial Host  
-   \- This element is visible

\- WHEN: This Group is hovered  
  \- Background color: \#CAC8C8

- WHEN: Current page name is guest-dashboard  
-   \- This element is visible

5.3 G:MY LISTINGS  
Conditionals (5):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: This URL contains host-overview  
  \- This element is visible

- WHEN: Current User’s Type \- User Signup is A Guest (I would like to rent a space)  
-   \- This element is visible

\- WHEN: Current User’s Type \- User Signup is A Host (I have a space available to rent) or Current User’s Type \- User Signup is Trial Host  
  \- This element is visible (checked)

5.4 G:HOUSE MANUALS AND VISITS  
Conditionals (4):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: Current User’s Type \- User Signup is A Guest (I would like to rent a space) and Search for Visitors:count \< 1  
  \- This element is visible

- WHEN: Current User’s Type \- User Signup is not A Guest (I would like to rent a space) and Current User’s Account \- Host/Landlord’s House manuals:count is 0  
-   \- This element is visible

\- WHEN: This Group is hovered  
  \- Background color: \#CAC8C8

5.5 G:MESSAGES  
Conditionals (4):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: This Group is hovered  
  \- Background color: \#CAC8C8

- WHEN: Current User’s Chat \- Threads:count is 0  
-   \- This element is visible

\- WHEN: Current page name contains messaging  
  \- This element is visible

\===========================================  
6\. NOTIFICATION BADGES & COUNT LOGIC  
\===========================================

6.1 MY PROPOSALS BADGE (I: Notification alert)  
Data Type: Icon  
Conditionals (2):

- WHEN: Current User’s Proposals List:filtered:count is 1  
-   \- This element is visible

\- WHEN: Current User’s Proposals List:filtered:count is 0  
  \- This element is visible

NOTE: The filter on Proposals List needs to be documented from the data source definition

6.2 MY LISTINGS BADGE  
Similar pattern \- uses filtered count

6.3 VIRTUAL MEETINGS BADGE  
Similar pattern \- uses filtered count

6.4 MY LEASES BADGE  
Similar pattern \- uses filtered count

6.5 MY FAVORITE LISTINGS BADGE  
Similar pattern \- uses filtered count

6.6 MESSAGES BADGE (G: number of messages)  
SPECIAL \- RED BADGE  
Data source: Current User’s Chat \- Threads:each item’s Message list:filtered:count

Conditionals (4):

- WHEN: This Group is visible  
-   \- Border style \- all borders: None

\- WHEN: Current User’s Type \- User Signup is A Host (I have a space available to rent)  
  \- Data source: Current User’s Chat \- Threads:each item’s Message list:filtered:count

- WHEN: Current User’s Type \- User Signup is A Guest (I would like to rent a space)  
-   \- Data source: Current User’s Chat \- Threads:each item’s Message list:filtered:count

\- WHEN: Current User’s Type \- User Signup is Trial Host  
  \- Data source: Current User’s Chat \- Threads:each item’s Message list:filtered:count

\===========================================  
7\. WORKFLOWS & NAVIGATION  
\===========================================

7.1 G:MY PROFILE IS CLICKED  
Step 1: Hide GF: profileDropdown  
Step 2: Trigger go to account page

7.2 G:MY PROPOSALS IS CLICKED  
Navigation: (to be documented \- check workflow)

7.3 G:MY LISTINGS IS CLICKED  
Navigation: (to be documented \- check workflow)

7.4 G:HOUSE MANUALS AND VISITS IS CLICKED  
Navigation: (to be documented \- check workflow)

7.5 G:MESSAGES IS CLICKED  
Navigation: (to be documented \- check workflow)

7.6 G:RENTAL APPLICATION IS CLICKED  
Navigation: (to be documented \- check workflow)

7.7 G:REVIEWS SECTION IS CLICKED  
Navigation: (to be documented \- check workflow)

7.8 G:REFERRAL IS CLICKED  
Navigation: (to be documented \- check workflow)

7.9 G:SIGN OUT IS CLICKED  
Action: User logout workflow

7.10 G:VIRTUAL MEETINGS IS CLICKED  
Multiple workflows based on User Type (two separate workflows visible)

7.11 G:MY FAVORITES IS CLICKED  
Navigation: (to be documented \- check workflow)

7.12 G:MY LEASES IS CLICKED  
Navigation: (to be documented \- check workflow)

7.13 G:MY PROPOSALS SUGGESTED IS CLICKED  
Navigation: (to be documented \- check workflow)

\===========================================  
8\. OPTION SETS USED  
\===========================================

USER TYPE (Option Set):

- User Signup is A Host (I have a space available to rent)  
- \- User Signup is A Guest (I would like to rent a space)  
- \- User Signup is Trial Host

NOTE: The full option set definition should be exported from Bubble’s Data \> Option Sets tab

\===========================================  
9\. DATA RELATIONSHIPS  
\===========================================

Current User has relationships to:

- Proposals List (list)  
- \- Listings (list)  
- \- Chat \- Threads (list)  
- \- Account \- Host/Landlord (single)  
-   └─ House manuals (list)

Each menu item requires access to these relationships to:

1. Display the correct menu items based on user type  
2. 2\. Calculate notification badge counts  
3. 3\. Navigate to the correct page with proper data context

\===========================================  
10\. FILTER CRITERIA (TO BE COMPLETED)  
\===========================================

The following counts use filtered lists \- the filter criteria needs to be extracted:

- Current User’s Proposals List:filtered:count  
- \- (Other filtered counts to be documented)

\===========================================  
11\. PAGE NAVIGATION MAPPING  
\===========================================

Menu Item → Page/URL Pattern:

- My Profile → /account (or URL contains “profile”)  
- \- My Proposals → /guest-dashboard (visible when on this page)  
- \- My Listings → /host-overview (visible when URL contains this)  
- \- Messages → /messaging (visible when page name contains “messaging”)  
- \- (Other navigation paths to be documented)

\===========================================  
12\. IMPLEMENTATION NOTES FOR CODE MIGRATION  
\===========================================

12.1 STATE MANAGEMENT:

- Track current user session  
- \- Monitor user type (Host/Guest/Trial Host)  
- \- Track current page/route for conditional visibility

12.2 DATA FETCHING:

- Fetch user profile data on login  
- \- Real-time count updates for:  
-   \* Proposals (filtered)  
-   \* Listings (filtered)  
-   \* Messages (unread count from Chat Threads)  
-   \* Virtual Meetings  
-   \* Leases  
-   \* Favorite Listings

12.3 CONDITIONAL RENDERING:

- Show/hide menu items based on:  
-   \* User type (Host vs Guest)  
-   \* Current URL/page  
-   \* Data availability (e.g., if count \> 0\)

12.4 NOTIFICATION BADGES:

- Implement real-time badge updates  
- \- Special styling for Messages badge (RED)  
- \- Hide badges when count is 0

12.5 DROPDOWN BEHAVIOR:

- Toggle on avatar click  
- \- Close on item click  
- \- Close on outside click  
- \- Position relative to avatar (offset: top 11px, left \-200px)

12.6 STYLING:

- Card style with shadow  
- \- White background (\#FFFFFF)  
- \- Border radius: 10px  
- \- Hover state: Background \#CAC8C8  
- \- Active state: Remove borders

\===========================================  
13\. DATABASE QUERIES NEEDED  
\===========================================

On component mount:

1. GET Current User data with related:  
2.    \- Proposals List  
3.    \- Listings  
4.    \- Chat Threads with Message counts  
5.    \- Virtual Meetings  
6.    \- Leases  
7.    \- Favorite Listings  
8.    \- House Manuals (through Account)

For notification badges:

1. COUNT unread/filtered Proposals  
2. 2\. COUNT active Listings  
3. 3\. COUNT unread Messages (aggregated from Threads)  
4. 4\. COUNT upcoming Virtual Meetings  
5. 5\. COUNT active Leases  
6. 6\. COUNT Favorite Listings

\===========================================  
14\. NEXT STEPS FOR COMPLETE DOCUMENTATION  
\===========================================

1. Extract specific filter criteria for each filtered count  
2. 2\. Document exact navigation URLs for each menu item  
3. 3\. Export Option Sets definition from Bubble  
4. 4\. Document any custom workflows or API calls  
5. 5\. Map all data fields used in the element  
6. 6\. Document responsive behavior (mobile vs desktop)  
7. 7\. Extract any privacy rules or permissions logic

\===========================================  
END OF DOCUMENTATION  
\===========================================