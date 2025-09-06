/**
 * @fileoverview This script initializes Materialize components and adds sound effects to button clicks.
 * @requires jQuery
 * @requires Materialize
 */

/**
 * Initializes Materialize components when the document is ready.
 * @listens DOMContentLoaded
 */
$(document).ready(function () {
  /**
   * Initializes the scrollspy component from Materialize.
   * @see {@link https://materializecss.com/scrollspy.html}
   */
  $('.scrollspy').scrollSpy({
    scrollOffset: 5,
    throttle: 1000,
  });

  /**
   * Initializes the modal component from Materialize.
   * @see {@link https://materializecss.com/modals.html}
   */
  $('.modal').modal();

  /**
   * Initializes the tooltip component from Materialize.
   * @see {@link https://materializecss.com/tooltips.html}
   */
  $('.tooltipped').tooltip();
});

/**
 * Attaches a click event listener to all elements with the class 'btn' to play a click sound.
 * @listens click
 */
$('.btn').click(() => new Audio('./sound/click.mp3').play());

/**
 * Attaches a click event listener to all elements with the class 'btn-floating' to play a click sound.
 * @listens click
 */
$('.btn-floating').click(() => new Audio('./sound/click.mp3').play());
