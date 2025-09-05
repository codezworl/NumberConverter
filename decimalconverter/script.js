// DOM Elements
const numberInput = document.getElementById("number-input");
const convertBtn = document.getElementById("convert-btn");
const result = document.getElementById("result");
const fromBaseSelect = document.getElementById("from-base");
const toBaseSelect = document.getElementById("to-base");
const inputHint = document.getElementById("input-hint");
const errorMessage = document.getElementById("error-message");
const resultContainer = document.querySelector(".result-container");
const copyBtn = document.getElementById("copy-btn");
const loadingOverlay = document.getElementById("loading-overlay");
const loadingSubtitle = document.getElementById("loading-subtitle");

// Validation patterns for each number system
const validationPatterns = {
  binary: /^[01]+$/,
  octal: /^[0-7]+$/,
  decimal: /^\d+$/,
  hexadecimal: /^[0-9A-Fa-f]+$/
};

// Input hints for each number system
const inputHints = {
  binary: "Enter a binary number (0-1)",
  octal: "Enter an octal number (0-7)",
  decimal: "Enter a decimal number (0-9)",
  hexadecimal: "Enter a hexadecimal number (0-9, A-F)"
};

// Number system conversion functions
const NumberConverter = {
  // Convert any base to decimal
  toDecimal: (value, fromBase) => {
    const base = baseConfig[fromBase].value;
    return parseInt(value, base);
  },

  // Convert decimal to any base
  fromDecimal: (decimal, toBase) => {
    const base = baseConfig[toBase].value;
    if (base === 16) {
      return decimal.toString(16).toUpperCase();
    }
    return decimal.toString(base);
  },

  // Direct conversion between non-decimal bases
  convert: (value, fromBase, toBase) => {
    console.log(`Converting ${value} from base ${fromBase} to base ${toBase}`);
    
    // First convert to decimal, then to target base
    const decimal = NumberConverter.toDecimal(value, fromBase);
    return NumberConverter.fromDecimal(decimal, toBase);
  }
};

// Base configurations
const baseConfig = {
  binary: { value: 2, name: "Binary" },
  octal: { value: 8, name: "Octal" },
  decimal: { value: 10, name: "Decimal" },
  hexadecimal: { value: 16, name: "Hexadecimal" }
};

// Utility functions
const showError = (message) => {
  errorMessage.textContent = message;
  errorMessage.classList.add("show");
  
  // Auto-hide error after 5 seconds
  setTimeout(() => {
    errorMessage.classList.remove("show");
  }, 5000);
};

const hideError = () => {
  errorMessage.classList.remove("show");
};

const updateInputHint = (baseType) => {
  inputHint.textContent = inputHints[baseType];
};

const validateInput = (input, baseType) => {
  if (!input.trim()) {
    return { valid: false, message: "Please enter a number" };
  }
  
  if (!validationPatterns[baseType].test(input)) {
    const baseName = baseConfig[baseType].name;
    return { 
      valid: false, 
      message: `Please enter a valid ${baseName.toLowerCase()} number` 
    };
  }
  
  return { valid: true };
};

const performConversion = (input, fromBase, toBase) => {
  try {
    const result = NumberConverter.convert(input, fromBase, toBase);
    console.log(`Conversion result: ${result}`);
    return result;
  } catch (error) {
    console.error("Conversion error:", error);
    throw new Error("Invalid number format");
  }
};

const updateResult = (convertedValue, fromBase, toBase) => {
  const fromName = baseConfig[fromBase].name;
  const toName = baseConfig[toBase].name;
  
  result.textContent = convertedValue;
  resultContainer.classList.add("has-result");
  copyBtn.style.display = "flex";
  
  // Add animation effect
  result.style.animation = "slideIn 0.5s ease";
  setTimeout(() => {
    result.style.animation = "";
  }, 500);
};

const resetResult = () => {
  result.textContent = "Select conversion type and enter a number";
  resultContainer.classList.remove("has-result");
  copyBtn.style.display = "none";
};

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    
    // Visual feedback
    const originalIcon = copyBtn.innerHTML;
    copyBtn.innerHTML = '<span class="copy-icon">✓</span>';
    copyBtn.style.background = "var(--success-gradient)";
    
    setTimeout(() => {
      copyBtn.innerHTML = originalIcon;
      copyBtn.style.background = "var(--accent-gradient)";
    }, 2000);
  } catch (err) {
    console.error("Failed to copy: ", err);
    showError("Failed to copy to clipboard");
  }
};

// Typewriter effect function
const typewriterEffect = (element, text, speed = 100) => {
  element.innerHTML = '';
  element.classList.add('typewriter');
  
  let i = 0;
  const timer = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
    } else {
      clearInterval(timer);
      // Keep cursor blinking for a moment, then remove it
      setTimeout(() => {
        element.classList.remove('typewriter');
      }, 2000);
    }
  }, speed);
};

// Show loading overlay with typewriter effect
const showLoading = () => {
  console.log("Showing loading overlay...");
  loadingOverlay.classList.add('show');
  
  // Start typewriter effect after a short delay
  setTimeout(() => {
    typewriterEffect(loadingSubtitle, 'made by alyan shahid', 80);
  }, 500);
};

// Hide loading overlay
const hideLoading = () => {
  console.log("Hiding loading overlay...");
  if (loadingOverlay) {
    loadingOverlay.classList.remove('show');
  }
  if (loadingSubtitle) {
    loadingSubtitle.innerHTML = '';
    loadingSubtitle.classList.remove('typewriter');
  }
};

// Emergency function to force hide loader (for debugging)
const forceHideLoader = () => {
  console.log("Force hiding loader...");
  hideLoading();
  const container = document.querySelector('.container');
  if (container) {
    container.style.display = 'flex';
  }
  if (numberInput) {
    numberInput.focus();
  }
};

// Add keyboard shortcut to force hide loader (press 'Escape')
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    forceHideLoader();
  }
});

// Event Listeners
const handleConversion = () => {
  hideError();
  
  const inputValue = numberInput.value.trim().toUpperCase();
  const fromBase = fromBaseSelect.value;
  const toBase = toBaseSelect.value;
  
  // Validate input
  const validation = validateInput(inputValue, fromBase);
  if (!validation.valid) {
    showError(validation.message);
    return;
  }
  
  // Check if conversion is needed
  if (fromBase === toBase) {
    showError("Please select different number systems for conversion");
    return;
  }
  
  // Show loading overlay
  showLoading();
  
  // Simulate processing time (3-4 seconds)
  const loadingTime = Math.random() * 1000 + 3000; // 3-4 seconds
  
  setTimeout(() => {
    try {
      const convertedValue = performConversion(inputValue, fromBase, toBase);
      updateResult(convertedValue, fromBase, toBase);
    } catch (error) {
      showError("Invalid number format or conversion error");
    } finally {
      // Hide loading overlay
      hideLoading();
    }
  }, loadingTime);
};

const handleFromBaseChange = () => {
  const fromBase = fromBaseSelect.value;
  updateInputHint(fromBase);
  resetResult();
  hideError();
  
  // Clear input when base changes
  numberInput.value = "";
  numberInput.focus();
};

const handleToBaseChange = () => {
  resetResult();
  hideError();
};

const handleInputChange = () => {
  hideError();
  
  // Real-time validation feedback
  const inputValue = numberInput.value.trim().toUpperCase();
  const fromBase = fromBaseSelect.value;
  
  if (inputValue && !validationPatterns[fromBase].test(inputValue)) {
    numberInput.style.borderColor = "var(--warning-gradient)";
  } else {
    numberInput.style.borderColor = "var(--border-color)";
  }
};

const handleKeyPress = (e) => {
  if (e.key === "Enter") {
    handleConversion();
  }
};

const handleCopy = () => {
  const resultText = result.textContent;
  if (resultText && resultText !== "Select conversion type and enter a number") {
    copyToClipboard(resultText);
  }
};

// Initialize the application
const initializeApp = () => {
  console.log("Universal Number System Converter initialized");
  
  // Show initial loading screen
  showInitialLoader();
  
  // Set initial state
  updateInputHint(fromBaseSelect.value);
  
  // Add event listeners
  convertBtn.addEventListener("click", handleConversion);
  fromBaseSelect.addEventListener("change", handleFromBaseChange);
  toBaseSelect.addEventListener("change", handleToBaseChange);
  numberInput.addEventListener("input", handleInputChange);
  numberInput.addEventListener("keypress", handleKeyPress);
  copyBtn.addEventListener("click", handleCopy);
  
  // Add some example conversions for demonstration
  setTimeout(() => {
    console.log("Example conversions:");
    console.log("Binary 1010 → Decimal:", NumberConverter.convert("1010", "binary", "decimal"));
    console.log("Decimal 255 → Hex:", NumberConverter.convert("255", "decimal", "hexadecimal"));
    console.log("Octal 377 → Binary:", NumberConverter.convert("377", "octal", "binary"));
  }, 1000);
};

// Show initial loader on page load
const showInitialLoader = () => {
  console.log("Showing initial loader...");
  
  // Hide main content initially
  const container = document.querySelector('.container');
  if (container) {
    container.style.display = 'none';
  }
  
  // Show loading overlay
  if (loadingOverlay) {
    loadingOverlay.classList.add('show');
  }
  
  // Start typewriter effect after a short delay
  setTimeout(() => {
    if (loadingSubtitle) {
      typewriterEffect(loadingSubtitle, 'made by alyan shahid', 80);
    }
  }, 500);
  
  // Hide loader and show main content after 4 seconds
  setTimeout(() => {
    console.log("Hiding initial loader after 4 seconds...");
    hideLoading();
    if (container) {
      container.style.display = 'flex';
    }
    if (numberInput) {
      numberInput.focus();
    }
  }, 4000);
};

// Start the application when DOM is loaded
document.addEventListener("DOMContentLoaded", initializeApp);