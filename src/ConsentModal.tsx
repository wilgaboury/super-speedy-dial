import { Component, createSignal } from "solid-js";
import { Modal } from "./Modal";
import { management, permissions } from "webextension-polyfill";

const consentPermissions = { origins: ["<all_urls>"] };

export const [hasConsent, setHasConsent] = createSignal<boolean>();

function updateHasConsent() {
  permissions.contains(consentPermissions).then(setHasConsent);
}

updateHasConsent();
permissions.onAdded.addListener(updateHasConsent);
permissions.onRemoved.addListener(updateHasConsent);

const ConsentModal: Component = () => {
  return (
    <Modal show={hasConsent() === false}>
      <div class="modal-content" style={{ "font-size": "20px" }}>
        Privacy Consent
      </div>
      <div class="modal-separator" />
      <div class="modal-content" style={{ width: "500px" }}>
        Unfortunatley, without the ability to send your bookmark URLs to
        third-party APIs, which may collect that information, Super Speedy Dial
        will not be able to generate thumbnails or retrieve favicons for your
        bookmarks. This is a core piece of functionality, so if you would like
        for that data to be private, please remove the extension.
      </div>
      <div class="modal-separator" />
      <div class="modal-buttons">
        <button
          class="save"
          onClick={async () => {
            if (await permissions.request(consentPermissions))
              setHasConsent(true);
          }}
        >
          Allow
        </button>
        <button class="delete" onClick={() => management.uninstallSelf()}>
          Remove
        </button>
      </div>
    </Modal>
  );
};

export default ConsentModal;
