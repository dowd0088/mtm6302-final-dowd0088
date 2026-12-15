# mtm6302-final-dowd0088

**Project title:** Fitpulse 

**Who is it for? Describe the people who will use it and when they might need it.**
<br>
Anyone who is serious about the gym and fitness in general 

**What will it help them do? What need or problem does it address?**
<br>
This should help people get in shape without all the stress of tracking steps, workouts and weight on their 
own. This helps them to have everything in one place that they can refer back too when working out and 
knowing how much weight to lift in the pursuit of getting stronger. All they should need to do is plug their 
workout progress into this app and make it their personal reference for future workouts. This app should also 
track steps if you have your phone anywhere on you.

F1: Workout Tracking 
The user can track what weight they lifted and how many sets/reps they 
did on a certain workout/machine and track it as a reference for how 
much they can lift for next time, too either keep lifting that weight, or 
lifting more for progressive overload. 

F2: Weight Tracking 
A pretty straight forward feature that users can use to track their 
weight, whether its daily, weekly, bi-weekly, or however they want to 
use it. 

F3: Step Counter 
Another straight forward feature that lets users track their steps daily. 

https://www.figma.com/design/qsNa1Q7P8sCoPnhwvmbf8i/Fitpulse-Low-Fidelity-Wireframes?node-id=0-1&p=f&t=gIY3HVfPgSudJUI6-0

I, George Dowd am the developer for this project

# Technical Summary – Milestone 3

## Project Overview

Fitpulse is a fitness tracking web application designed to help users keep track of their workouts, body weight, and daily steps. The application uses HTML, CSS, and JavaScript to create an interactive interface that allows users to enter and view their fitness information.

## HTML

HTML was used to create the structure of the application. The page is divided into different sections, including the welcome area, dashboard, workout tracking, weight tracking, step counter, settings, and statistics.

Forms were created to allow users to enter their profile information, workouts, and body weight. Navigation links allow users to move between the different sections of the application.

## CSS

CSS was used to create the visual design of Fitpulse. The application uses a dark background with orange accents to create a fitness inspired appearance.

Flexbox and CSS Grid were used to organize the content, cards, forms, and dashboard. Media queries were also included to make the layout responsive across desktop, tablet, and mobile screen sizes.

## JavaScript Plan

JavaScript was planned to provide the interactive functionality of the application. The main features include saving profile information, adding workouts, tracking weight entries, displaying fitness statistics, and managing saved information.

Arrays of objects are used to organize workout and weight information. Named functions are used to separate different tasks and make the code easier to understand and maintain.

## Local Storage

Local Storage was selected to save information in the user's browser. Separate project specific storage keys were planned for the user profile, workouts, weight entries, and daily steps.

This allows information to remain available when the user refreshes or reopens the application.

## Step Tracking Limitation

The step counter was designed to display daily step information when a supported phone tracking source is available. A regular webpage cannot automatically access a phone's native step history without an appropriate integration. This limitation was identified during planning.

## Conclusion

Milestone 3 focused on developing the interface and planning the JavaScript functionality for Fitpulse. The work established the structure, visual design, and implementation plan needed to move toward a functional final application.

# Reflection – Milestone 3

During Milestone 3, I focused on turning my Fitpulse application plan into a more complete interface prototype. This involved creating the HTML structure, styling the different sections, and planning how JavaScript would be used to make the application interactive. One of the biggest challenges was organizing all the features into a layout that was easy to navigate. Since Fitpulse includes workout tracking, weight tracking, a step counter, and statistics, I needed to make sure each feature had its own section while keeping the overall design consistent.
Another challenge was planning the JavaScript functionality. I needed to think about how information would be stored, displayed, edited, and deleted. Breaking the application into smaller functions helped me understand how each feature would work and how the different parts would connect. I also considered the limitations of browser based step tracking. I learned that accessing a phone's actual step count requires a supported integration, rather than simply using regular JavaScript. Overall, Milestone 3 helped me understand how important it is to plan the interface and functionality before completing the development process. It also gave me a clearer idea of how HTML, CSS, JavaScript, and Local Storage work together to create an interactive web application.

<br>

# Technical Summary – Final Project

## Project Overview

Fitpulse is a fitness tracking web application developed using HTML, CSS, and vanilla JavaScript. The application allows users to save basic profile information, record workouts, track body weight, and view fitness related statistics.

The main goal was to create a responsive and interactive application that allows users to manage their fitness information directly through their browser.

## HTML

HTML was used to build the structure of the application. Semantic sections and form elements organize the different features, including the dashboard, profile setup, workout tracking, weight tracking, step counter, settings, and statistics.

Labels and input fields help users enter information, while buttons allow them to interact with the application.

## CSS

CSS was used to create the visual appearance of Fitpulse. The design uses a dark background, dark grey cards, white text, and bright orange accents.

CSS Grid and Flexbox were used to organize the dashboard and tracking sections. Media queries were added to adjust the layout for different screen sizes.

Focus styles were also included to make interactive elements easier to identify when navigating with a keyboard.

## JavaScript Functionality

Vanilla JavaScript is used to manage the application's interactive features.

The application uses:

- **Variables:** `const` and `let` store information and references to HTML elements.
- **Arrays:** The `workouts`, `weightEntries`, and `dailySteps` arrays organize application data.
- **Objects:** Workout entries, weight entries, and the user profile store related information together.
- **Named functions:** Functions such as `addWorkout()`, `addWeight()`, `showWorkouts()`, `showWeights()`, and `updateDashboard()` organize the application's functionality.
- **Conditions and comparisons:** These validate user input and determine what information should be displayed.
- **DOM manipulation:** JavaScript updates the page when information is added, edited, or deleted.
- **Event listeners:** `addEventListener()` responds to form submissions and button clicks.

## Local Storage

Local Storage is used to save information in the user's browser so it remains available after refreshing the page.

The application uses four project specific storage keys:

- `mtm6302-fitpulse-profile`
- `mtm6302-fitpulse-workouts`
- `mtm6302-fitpulse-weight-entries`
- `mtm6302-fitpulse-daily-steps`

The application uses `JSON.stringify()` to save information and `JSON.parse()` to retrieve it. Saved information is checked before parsing, and the application handles errors when stored information cannot be read.

The Clear All Data feature removes only the Local Storage keys belonging to Fitpulse.

## Core Features

### 1. Workout Tracking

Users can record exercises, workout dates, weight lifted, sets, and repetitions. Workout entries can also be edited or deleted.

### 2. Weight Tracking

Users can record their body weight using either pounds or kilograms. Previous entries can be viewed, edited, and deleted.

### 3. Dashboard and Statistics

The dashboard displays workout and weight information. Statistics are calculated from the saved entries rather than relying on manually stored totals.

### 4. Step Tracking

The application includes a step counter section that communicates when step tracking is unavailable. Automatic access to phone step data requires a supported device integration, which is a known limitation of the current browser based implementation.

## Limitations

Fitpulse currently stores information locally in the browser. This means information is not synchronized between different devices or browsers.

The application does not currently include a full account authentication system or a server database.

Automatic phone step tracking is also unavailable without a supported integration.

## Conclusion

The final project combines HTML, CSS, and JavaScript to create a responsive fitness tracking application. It demonstrates the use of arrays, objects, functions, DOM manipulation, event listeners, input validation, and Local Storage to create an interactive web experience.

# Reflection – Final Project

Throughout the final project, I developed Fitpulse, a fitness tracking application designed to help users organize their workouts, monitor their body weight, and view their fitness progress. One of the most important things I learned during this project was how to take an application idea and turn it into a working web application. I had to consider both the user's needs and the technical requirements while building the different features. A major challenge was implementing JavaScript functionality. Working with arrays of objects, named functions, event listeners, and Local Storage helped me better understand how JavaScript can make a website interactive. I also learned how important it is to separate functionality into smaller functions so that the code is easier to manage and troubleshoot. Another challenge was making sure that information remained saved after refreshing the page. Using Local Storage helped me understand how data can be stored and retrieved in the browser without needing a server or database. I also had to consider the limitations of certain features. For example, automatic step tracking requires access to a supported phone data source. This helped me understand that not every feature can be implemented using regular browser JavaScript alone. The project also helped me improve my problem solving skills. When something did not work as expected, I needed to review my HTML, CSS, and JavaScript to identify where the issue was coming from. Overall, this project helped me become more comfortable with JavaScript and the process of developing a complete web application. I gained a better understanding of how different web technologies work together and how important planning, testing, and troubleshooting are throughout development. If I were to continue developing Fitpulse, I would like to improve the visual presentation of the statistics, introduce more detailed workout progress tracking, and investigate a supported phone integration for automatic step tracking.