=== LottieFiles ===
Author URI: https://lottiefiles.com
Plugin URI: https://lottiefiles.com/plugins/wordpress
Contributors: lottiefile
Tags: lottie, bodymovin, gutenberg, animation, animations
Requires at least: 5.9
Tested up to: 7.1
Requires PHP: 5.6
Stable Tag: 3.1.1
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

LottieFiles for WordPress is the easiest way to add Lottie animations to your WordPress website using the Gutenberg editor.

== Description ==

LottieFiles for WordPress gives you access to over 50k free and ready to use Lottie animations that you can easily embed on your website. Adding animations is quick and simple: simply drag and drop the animation of your choice anywhere in your page and post and make your site stand out, no coding or design skills needed. Bring your content to life and explain your product and service in a more exciting way to your users!

= Features =

- Transform your website into animated web experiences using the Gutenberg Editor
- Search and access over 50,000 free and ready to use Lottie animations
- Access to your **Private files** from LottieFiles
- Drag & drop a Lottie JSON file
- Insert a Lottie animation from URL
- Save and re-use animation data JSON files through the **WordPress Media Library**
- **Customize your Lottie**, everything is **configurable directly within the the Gutenberg Editor**, through the block’s controls
- Includes customization options, allowing you to customize:
  - Background color of the animation
  - The **speed** of the animation
  - **Play** on page load, click, scroll or mouse over
  -  **Loop** the animation or play once
  - Play the animation in reverse
  - The **dimensions (width and max width) with responsive controls**

== Playback and external services ==

The plugin ships its own dotLottie Web player and WebAssembly renderer. Existing Lottie blocks can play JSON and dotLottie files. Animations that use expressions should be exported with those properties baked into keyframes.

WordPress serves the player locally. Viewing an animation loads the file from the URL selected by the author. Using Discover or connecting an account sends requests to LottieFiles for authentication, search and workspace files. Optional usage sharing sends usage events to Amplitude and, when configured, editor error reports to Bugsnag. See the [LottieFiles privacy policy](https://lottiefiles.com/page/privacy-policy) and [terms](https://lottiefiles.com/page/terms-and-conditions).

Editable plugin sources and build instructions are included in the distribution. The player comes from [dotLottie Web](https://github.com/LottieFiles/dotlottie-web/tree/fa48788eb7d16887fe38b783da14fb6e394c2f63).

The toolbar adapts the [dotLottie viewer](https://github.com/LottieFiles/dotlottie-web/blob/fa48788eb7d16887fe38b783da14fb6e394c2f63/apps/viewer/src/components/players.tsx) under its MIT license. Play, Pause and Stop use [Font Awesome Free 5.15.4](https://github.com/FortAwesome/Font-Awesome/tree/5.15.4/svgs/solid) by Fonticons, Inc. Loop uses [IcoMoon Free](https://github.com/Keyamoon/IcoMoon-Free) by IcoMoon. The original SVG paths are used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

== Installation ==

= Automatic installation =

Automatic installation is the easiest option — WordPress will handle the file transfer, and you won’t need to leave your web browser.

1. Log in to your WordPress dashboard
2. Navigate to the “Plugins” menu
3. Search for “LottieFiles”
4. Click “Install Now” and WordPress will take it from there
5. Activate the plugin through the “Plugins” menu in WordPress

= Manual installation =

1. Upload the entire `lottiefiles` folder to the `wp-content/plugins/` directory
2. Activate the plugin through the “Plugins” menu in WordPress

= After activation =

1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Lottie **
3. Click on the **Lottie** to add the block

== Frequently Asked Questions ==

= What is Lottie? =

[Lottie](https://lottiefiles.com/what-is-lottie) is a JSON-based animation file format that enables designers to ship animations on any platform as easily as shipping static assets. They are small files that work on any device and can scale up or down without pixelation.

= Can I use this Plugin with Elementor? =

The plugin currently does not support Elementor

= Where can I report any bugs and/or request additional features? =

If you have spotted any bugs, or would like to request additional features from the plugin, please [file an issue](https://feedback.lottiefiles.com/plugin-wordpress).

== Screenshots ==

1. Lottie block
2. Block settings
3. LottieFiles plugin

== Changelog ==

= 3.1.1 =

* Scope animation playback to Lottie blocks and ship a local renderer with expression support disabled.
* Preserve previously saved blocks and support JSON and dotLottie in the editor and on the published page.

## 3.1.0

### Security

- Fixed unauthenticated REST API endpoint vulnerability (CVE-2026-0717)
- Added proper permission callbacks and capability checks to REST API endpoints
- Removed "Share LottieFiles account with other users" feature

## 3.0.0

### Minor Changes

- Fixes breaking changes in Gutenberg

## 2.9.0

### Minor Changes

- Dependencies update and BugSnap implementation

## 2.8.0

### Minor Changes

- Fix for Lottie block throwing block validation error

## 2.7.0

### Minor Changes

- fix for LottieFiles WP plugin's CSS affects other input elements in the WP Block Editor

## 2.6.0

### Minor Changes

- fix for plugin affecting UI of other wordpress pages

## 2.5.0

### Minor Changes

- dotLottie support refactor
- interactivity bugs fixed
- CDN enable for new users error solved

## 2.4.0

### Minor Changes

- New feature to give an option for the user to use the CDN or use local player
- Fix for animation play on hover, click and scroll
- Search feature gate removed on workspaces

## 2.3.0

### Minor Changes

- Fixes for lottie player size on safari browser

## 2.2.0

### Minor Changes

- Fixes for pagination, search and interactivity

## 2.1.0

### Minor Changes

- Fixes for Gutenberg plugin compatibility and sidebar UI enhancements

## 2.0.0

### Major Changes

- Major workflow update

## 1.1.0

### Minor Changes

- Fixed Block Movement/ Drag & Drop issue
- fixed Import from media library

## 1.0.5

### Patch Changes

- UI fixes, copy fixes

## 1.0.4

### Patch Changes

- Hit counter fix
- Interactivity scroll fix
- CSS Namespace population fix
- Only load CSS where relevant

## 1.0.3

### Patch Changes

- Upload JSON fixes

## 1.0.2

### Patch Changes

- Update common php function names to be unique to avoid namespace clashes

## 1.0.1

### Patch Changes

- Documentation updates for readme and dev readme
- Updates for WordPress SVN listing

## 1.0.0

### Major Changes

- First stable release

