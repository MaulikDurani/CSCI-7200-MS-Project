var searchFormInitValues;

$(function() {
  searchFormInitValues = $("#pagingStatusForm").serializeArray();

  $("#pagingStatusForm").submit(function() {
    return false;
  });

  $("#resetSearch").click(function() {
    var form = $("#pagingStatusForm");
    
    form.find("input:checkbox").attr("checked", false);

    // only form fields with following name will be restored to original values
    var fieldsNamesToRestore = ["fulltextSearch", "fromDate", "toDate", "facetFilter"];

    $.each(searchFormInitValues, function(i, el) {
      var formElement = form.find('input[name="' + el.name + '"]');
      if ($.inArray(el.name, fieldsNamesToRestore) > -1) {
        // restore form fields initial value
        formElement.val(el.value);
      }
    });
    reloadPaging();
  });

  // search result page button
  $('#search-new').click(function () {
    this.form.submit();
  })

  // search result page button
  $('#search-advanced').click(function () {
    this.form.submit();
  })

  // search result page button
  $('#search-reset').click(function () {
    $(this.form.beanaction).val("searchreset");
    this.form.submit();
  })

});

function switchPage(currentPage, pageSize) {
  $("#pagingStatusForm #currentPage").val(currentPage);
  $("#pagingStatusForm #pageSize").val(pageSize);
  reloadPaging();
}

function switchPageSize(pageSize) {
  $("#pagingStatusForm #pageSize").val(pageSize);
  $("#pagingStatusForm #currentPage").val(1);  
  reloadPaging();
}

function searchArchive() {
  $("#pagingStatusForm #currentPage").val(1);
  reloadPaging();
}

function switchSortMode(fieldname) {
  var jForm = $("#pagingStatusForm");
  jForm.find('input[name=sortby]').val(fieldname);
  reloadPaging();
}




function reloadPaging() {
  var form = $("#pagingStatusForm");
  var formParams = form.serialize();
  var url = form.find("input[id='url']").val();

  //disable the submit button
  $('input[type=submit]', form).attr('disabled', 'disabled');

  // these fields must be checked and probably removed from query string if user did not modified their values
  var fieldsToCheck = ["fulltextSearch", "fromDate", "toDate"];
  // loop all predefined fields and check if user has modified form value
  $.each(searchFormInitValues, function(i, el) {
    var formElement = form.find('input[name="' + el.name + '"]');
    if ($.inArray(el.name, fieldsToCheck) > -1 && el.value == formElement.val()) {
      // remove parameter value from search string if its value has not changed from initial 'demo' value
      formParams = formParams.replace(encodeURIComponent(el.value).replace(/\%20/g, '+'), '');
    }
  });

  $.ajax({
    url: url,
    data: formParams,
    cache: false,
    success: function(resp) {
      $("#paging-dyn-content").html(resp);
      $(".block-image .zoom").lightBox({fixedNavigation:true});
      //enable the submit button again
      $('input[type=submit]', $("#pagingStatusForm")).removeAttr('disabled');
      initCheckBoxes(); // after switchit to the next page, inits teaser-info with checkboxes on the image download page in lightbox view
      loadPlayer();
      initAccordion("#paging-dyn-content");
      initAccordionBg("#paging-dyn-content");
      initTargetBlank();
    },
    error: function(resp) {
     //enable the submit button again
     $('input[type=submit]', $("#pagingStatusForm")).removeAttr('disabled');
    }
  });
  return false;
}

// This code is responsible for year filtering in accordion teasers (IR Archive).
$(function() {
  $(".form-info2 .sel01").change(function() {
    var form = $(this.form);
    var url = form.find("input[name=url]").val();
    var yearFacetField = form.find("input[name=facetFilter]");

    if (isNaN(this.value)) {
      form.find("input[name=facetFilter]").val("");
    } else {
      form.find("input[name=facetFilter]").val("year:" + this.value);
    }
    

    var formParams = form.serialize();
    var resultDiv = form.parent().next().find("div.paging");

    $.ajax({
      url: url,
      data: formParams,
      cache: false,
      success: function(resp) {
        resultDiv.html(resp);
      },
      error: function(resp) {
      }
    });
  });
});

// Event page filtering
$(".form-info").find("select[name='facetFilter']").change(function () {
  var form = $(this.form);
  form.find("input[name='currentPage']").val(1);
  reloadPaging();
});

// Bilderdownload-page filtering
$(".form-info").find("select[name='sortby']").change(function () {
  reloadPaging();
});


/**
 * reload Tab on the search result page with the parameters passed.
 */
function reloadTab(sortby, page, pageSize, type, url, element) {
  var params = $("#pagingStatusForm").serialize() + "&pageSize=" + pageSize + "&currentPage=" + page + "&type=" + type + "&sortby=" + sortby;
  if (typeof(reloadTabActive) !== "undefined" && reloadTabActive) {
    return false;
  }
  reloadTabActive = true;
  $.ajax({
    url:url,
    data:params,
    success:function (resp) {
      var target = $(element).closest("div.info");
      target.html(resp);
      reloadTabActive = false;
    }
  });
  return false;
}

/**
 * Toggle grouped/ungrouped on search result page
 */
function switchButton() {
    var jForm = $("#pagingStatusForm");
    var grouped = jForm.find('input[name=groupMode]');
    if (grouped.val() == "plain") {
        grouped.val("grouped");
    }
    else {
        grouped.val("plain");
    }
    reloadPaging();
};