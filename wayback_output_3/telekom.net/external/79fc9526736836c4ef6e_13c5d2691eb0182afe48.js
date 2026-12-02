function selectCheckbox(url, checkbox, collectionContentID, binaryContentId) {
  $.ajax({
        url: url,
        data: "checked=" + checkbox.checked + "&collectionContentID=" + collectionContentID + "&binaryContentId=" + binaryContentId,
        cache: false,
        success: function(resp) {
	 initCheckBoxes();
        }
      });
  return false;
}
