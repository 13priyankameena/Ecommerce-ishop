function generateImageName(originalName) {
  const ext = originalName.split('.').pop(); // file extension
  const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1e9);
  return `${uniqueName}.${ext}`;
}

// Example
console.log(generateImageName("photo.jpg"));
export { generateImageName };