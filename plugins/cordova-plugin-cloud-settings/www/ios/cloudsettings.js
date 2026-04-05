cordova.define("cordova-plugin-cloud-settings.CloudSettingsPlugin", function(require, exports, module) {

  var fakeCloudPluginBrain = {
    
    isSignedInToICloud: function(successCallback, errorCallback) {
      if (typeof successCallback === 'function') {
        successCallback(false);
      }
    },
    
    load: function(successCallback, errorCallback) {
      try {
        var realLocalData = co_doubleduck_dynamons3_data_Persistence.adapter()._data;
        var result = {
          data: haxe_format_JsonPrinter.print(realLocalData, null, null)
        };
        if (typeof successCallback === 'function') {
          successCallback(result);
        }
      } catch (e) {
        if (typeof successCallback === 'function') {
          successCallback({ data: "{}" });
        }
      }
    },

    save: function(options, successCallback, errorCallback) {
      if (typeof successCallback === 'function') {
        successCallback();
      }
    },
    exists: function(successCallback, errorCallback) {
      if (typeof successCallback === 'function') {
        successCallback(true);
      }
    },
    delete: function(successCallback, errorCallback) {
      if (typeof successCallback === 'function') {
        successCallback();
      }
    },
    enableDebug: function(successCallback, errorCallback) {
      if (typeof successCallback === 'function') {
        successCallback();
      }
    }
  };

  module.exports = fakeCloudPluginBrain;

});