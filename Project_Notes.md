# Project Tasks

- Total Tasks(10)

### Template

- [] Task#0
    - Title: Task Title
    - Observed: Observation
    - Action: Action to take
    - Done when: Completeion

### Doing(2)

- [] Task#11
    - Title: App API objects not match backend
    - Observed: App gets error due to inconsistent API objects
    - Action: Fix the endpoints objects and objects
    - Done when: App does not show any error and loads data as from API

- [] Task#2
    - Title: Accessing private resources
    - Observed: App tries to access private resources with each request
    - Action: Stop accessing or make public if resources needed and safe
    - Done when: No logs in backend of private resource access

- [] Task#10
    - Title: Fix app and do more test and add tasks
    - Observed: All features cannot be tested yet due to previous error
    - Action: Fix current bugs and test signin, load feed, search & filer, create post, verify post visible
    - Done when: When all features are tested and easy bugs are captured in tasks

### Not Done(8)

- [] Task#3
    - Title: Posting does not work
    - Observed: User cannot post anything using app form or button don't work
    - Action: Setup the posting area and test posting API working
    - Done when: When a signed in user can post an issue with optional images

- [] Task#4
    - Title: Placeholder left and right sidebar UI elements
    - Observed: Left and right sidebar UI elements do not do anything when interacted
    - Action: Make them interactable or show as coming soon
    - Done when: User get clear feedback when interacts with Left and right sidebar

- [] Task#5
    - Title: Restrict users from uploading profile image
    - Observed: Not enough capacity to serve profile images
    - Action: Fallback and use the username first letter as icon
    - Done when: User's username first letter shows as image and user not allowed to upload profile image

- [] Task#6
    - Title: Feed filtering does not work
    - Observed: Nearby, Trending, Resolved feed filters do not work
    - Action: Add filtering in request when fetching feed based on feed filter selected
    - Done when: When feed filter's based on user selection

- [] Task#7
    - Title: Search bar does not work
    - Observed: When user searchs no input taken and no interaction
    - Action: Working searchbar that fetches filtered feed with search param
    - Done when: When user can see feed with posts containing their search in title and description

- [] Task#8
    - Title: Inconsistent theme across app
    - Observed: Signup and Signin page has different theme compared to rest of app
    - Action: Change hardcoded colors to themes and quickly changeable colors
    - Done when: When all pages have consistent theme and theme is easy to change

- [] Task#9
    - Title: No feedback after signup
    - Observed: When signed up app says nothing and redirect to signin
    - Action: Show a proper feedback message
    - Done when: User gets clean feedback in signup and signin flow

- [] Task#10
    - Title: Hydration error when closing and re-open feed page
    - Observed: App shows hydration error when tab closed and re-open
    - Action: Fix the hydration error
    - Done when: When the tab is re-open no hydration error

- [] Task#12
    - Title: Feed loading animation not visible
    - Observed: When feed loads shows no posts then posts after sometime without loading
    - Action: Add loading spinner when fetching issues
    - Done when: Feed shows loading spinner when issues are not loaded

- [] Task#13
    - Title: Unable to fetch single issue
    - Observed: Single issue page not visible gives unable to connect error
    - Action: Fix connection with backend and load single issue data
    - Done when: Clicking each issue should show its own page

- [] Task#14
    - Title: Issue card shows comment input only
    - Observed: Issue card upvote, edit, delete and other button do not interact
    - Action: Fix the interaction or show coming soon
    - Done when: User can ineract or get feedback

- [] Task#15
    - Title: Show top comments on feed page cards
    - Observed: Feed page cards show comment input but no Top comment
    - Action: Show top comments on feed page cards
    - Done when: Top comments visible on feed page cards

- [] Task#16
    - Title: UI breaks when screen size shirnks
    - Observed: Sidebar and issue card footer text overlaps
    - Action: Collapse the sidebar and truncate issue card footer text
    - Done when: When screen size is too low UI still visible

- [] Task#17
    - Title: Minimise API data size
    - Observed: Too much complex entites and data transfer when unused
    - Action: Simply API objects to transfer needed compact data
    - Done when: All fields in API are meaningful and useful

- [] Task#18
    - Title: Issue Feed has duplicate ID
    - Observed: When more feed loads get Issue ID duplicate error
    - Action: Fix ID generation and mapping make sure it is not duplicate
    - Done when: Issue Feed ID are unique

- [] Task#19
    - Title: Issue Media URL CDN does not exist
    - Observed: Fails to fetch images from media url
    - Action: Remove CDN images in dataset
    - Done when: All Issue media images fetched without issues

- [] Task#20
    - Title: 401 Error when logged out
    - Observed: When user in Guest mode Error icon shows error even if app functional
    - Action: Resolve error or remove its generation
    - Done when: No error when user is logged out

- [] Task#21
    - Title: Add Welcome card
    - Observed: When user is Guest project can feel confusing
    - Action: Show a welcome card with description about project and sign up link or use as guest to new Users
    - Done when: New user sees a welcome card that navigates them to places

- [] Task#22
    - Title: Add Map View
    - Observed: Map View does not work
    - Action: Add Map view page using issue clusters API to show top issues in an area
    - Done when: Map view provides real insight on issues on a map

### Done

- [x] Task#9
    - Title: Avatar failing when split on undefined
    - Observed: Got nextjs error that avatar wrapper cannot read properties of undefined reading 'split'
    - Action: Fix the error and make frontend load properly for risky values
    - Done when: When frontend not crashes when feed data is inconsistent

- [x] Task#1
    - Title: API endpoints cannot be accessed
    - Observed: App unable to access when using correct API
    - Action: Check and fix why backend endpoints not accessible
    - Done when: When frontend can load and show data
