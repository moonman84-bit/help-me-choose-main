
# Help me choose

This project gives the prospective customer quiz-like questions to correctly provide them with the best phone match of the flagship models Samung Galaxy Flip8, Samung Galaxy Fold8 and Samung Galaxy Fold8 Ultra. It uses a scored based system, calcualting an end result.

The project use JSON data files for all translations, which are all located the /data folder.

The "base_[cc].json" holds the translations for all the questions, titles and buttons. It also holds the answer weightings.

The "device-data-[cc].json" holds the product descriptions for each device; the key features, prices and the image urls.

It would be advisable to copy the contents of the "base_uk.json" and "device-data-uk.json" as standard base as they hae the correct image urls.


To compile the correct market, the reference needs to be changed in the following places:
"ProductCards.jsx"
"Quiz.jsx"

After this "npm run build", will compile the build files to be added into AEM.

Note: As the included "react-image-slider" package doesn't seem to be compiling it's CSS into the final build, the CSS has added a file called aem-snippet.html in the public folder. This needs to be added in the "HTML" section of the static raw code component on AEM.



# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.



### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.



