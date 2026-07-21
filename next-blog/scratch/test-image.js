const { createClient } = require("@sanity/client");
const imageUrlBuilder = require("@sanity/image-url");

const client = createClient({
  projectId: "yortnlki",
  dataset: "production",
  apiVersion: "2026-07-20",
  useCdn: false,
});

const builder = imageUrlBuilder.createImageUrlBuilder ? imageUrlBuilder.createImageUrlBuilder(client) : imageUrlBuilder(client);

const testImage = {
  _type: "image",
  asset: {
    _ref: "image-b4c731e414734127827f738f2a933012-1920x1080-jpg",
    _type: "reference"
  }
};

try {
  console.log("URL:", builder.image(testImage).width(100).url());
} catch (e) {
  console.error("Error:", e);
}
