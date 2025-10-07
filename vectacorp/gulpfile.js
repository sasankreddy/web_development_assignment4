const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const sourcemaps = require("gulp-sourcemaps");
const gulpAutoprefixer = require("gulp-autoprefixer");
const cleanCSS = require("gulp-clean-css");

const paths = {
  scssEntry: "src/scss/styles.scss",
  scssWatch: "src/scss/**/*.scss",
  cssDest: "css" // output where your HTML expects it
};

function styles() {
  return gulp.src(paths.scssEntry)
    .pipe(sourcemaps.init())
    .pipe(sass.sync({ outputStyle: "expanded" }).on("error", sass.logError))
    .pipe(gulpAutoprefixer({ cascade: false }))
    .pipe(cleanCSS({ level: 2 }))
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest(paths.cssDest));
}

function watch() {
  gulp.watch(paths.scssWatch, styles);
}

exports.default = gulp.series(styles, watch);
exports.build = gulp.series(styles);
