$(document).ready(function () {
  $.ajax({
    method: "GET",
    url: "https://api.api-ninjas.com/v1/quotes",
    headers: { "X-Api-Key": "RclWb7fTta2IW9Fsiv5WxQ==UPqkUy8DkF1gaI5p" }, // Replace with your API key
    contentType: "application/json",
    success: function (result) {
      if (result && result.length > 0) {
        $("#quoteText").text('"' + result[0].quote + '"');
        $("#quoteAuthor").text("- " + result[0].author);
      }
    },
    error: function (jqXHR) {
      $("#quoteText").text("Error fetching quote.");
      $("#quoteAuthor").text("");
      console.error("Error: ", jqXHR.responseText);
    },
  });
});
