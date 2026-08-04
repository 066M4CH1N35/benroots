Sasstarter
==========

A quick-start responsive framework for frontend development with [Sass].

Version
-------

1.8 (#bef202)

Plugins
-------

Sasstarter use this:

* [Compass] - Compass is an open-source CSS Authoring Framework.
* [Normalize.css] - A modern, HTML5-ready alternative to CSS resets.
* [Modernizr] - Modernizr tells you what HTML, CSS and JavaScript features the user’s browser has to offer.
* [jQuery] - A fast, small, and feature-rich JavaScript library.
* [Easing] - A jQuery plugin from to give advanced easing options.
* [FitVids] - A lightweight, easy-to-use jQuery plugin for fluid width video embeds.
* [SmartResize] - Debounced and Throttled Resize Events for jQuery.

Structure
---------

```
sasstarter/
│
├── css/
│   ├── main.css                (sass output)
│   └── normalize.css           (the best of css resets)
│
├── img/
│   └── loading.gif             (fake 'loading' background)
│
├── js/
│   ├── functions.js            (for your functions and shit)
│   ├── grid.js                 (the visual guide for your layout)
│   ├── jquery.js               (jquery library)
│   ├── modernizr.js            (html5 + css3 for the masses)
│   └── plugins.js              (you can add more plugins here)
│
│── sass/
│   ├── main.scss               (basic sass configuration)
│   └── main-responsive.scss
│       ├── 4col                (mobile - portrait view)
│       ├── 6col                (mobile - landscape view)
│       ├── 9col                (for devices with 800 wide)
│       ├── 12col               (for devices with 1024 wide)
│       └── 16col               (for devices with 1280+ wide)
│
├── .gitignore                  (wow. ignore. such. files.)
├── .htaccess                   (error handling)
├── README.md                   (you're reading it right now)
├── favicon.ico                 (16x16 of pure art)
├── apple-touch-icon.png        (180x180)
├── config.rb                   (compass config)
├── favicon.ico                 (16x16 of pure art)
└── index.html                  (duh!)
```

Install [Compass]
-----------------

```
gem install compass
```

Compiling
---------

```
compass watch
```

License
-------

Sasstarter is under a [Creative Commons Attribution License].

-------

A [Seventy Three] Project.

[Seventy Three]: http://setetres.st
[Sass]: http://github.com/nex3/sass
[Compass]: http://github.com/Compass/compass
[Normalize.css]: http://github.com/necolas/normalize.css
[Modernizr]: http://github.com/Modernizr/Modernizr
[jQuery]: http://github.com/jquery/jquery
[Easing]: http://github.com/gdsmith/jquery.easing
[FitVids]: http://github.com/davatron5000/FitVids.js
[SmartResize]: http://github.com/louisremi/jquery-smartresize
[Creative Commons Attribution License]: http://creativecommons.org/licenses/by/4.0
