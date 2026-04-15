const state = {
  stepIndex: 0,
  selections: {}
};

const stepTitle = document.getElementById("step-title");
const stepHint = document.getElementById("step-hint");
const endingPreview = document.getElementById("ending-preview");
const endingPreviewText = document.getElementById("ending-preview-text");
const optionsContainer = document.getElementById("options");
const stepWarning = document.getElementById("step-warning");
const stepWarningText = document.getElementById("step-warning-text");

const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");

const builderScreen = document.getElementById("builder-screen");
const resultScreen = document.getElementById("result-screen");
const restartBtn = document.getElementById("restart-btn");
const downloadBtn = document.getElementById("download-btn");

const sceneBackground = document.getElementById("scene-background");
const sceneCharacter = document.getElementById("scene-character");
const sceneEffect = document.getElementById("scene-effect");
const sceneEffectTransition = document.getElementById("scene-effect-transition");
const sceneSound = document.getElementById("scene-sound");
const sceneSoundTransition = document.getElementById("scene-sound-transition");
const sceneBubble = document.getElementById("scene-bubble");
const sceneBubbleTransition = document.getElementById("scene-bubble-transition");
const sceneWindow = document.getElementById("scene-window");
const sceneWindowTransition = document.getElementById("scene-window-transition");

const resultStoryImage = document.getElementById("result-story-image");
const resultPanel8Image = document.getElementById("result-panel8-image");
const resultBackground = document.getElementById("result-background");
const resultCharacter = document.getElementById("result-character");
const resultEffect = document.getElementById("result-effect");
const resultSound = document.getElementById("result-sound");
const resultBubble = document.getElementById("result-bubble");
const resultWindow = document.getElementById("result-window");

const workspace = document.getElementById("workspace");
const comicExport = document.getElementById("comic-export");
const layerTransitionTimers = new Map();
const layerTransitionRequests = new Map();
const imagePreloadCache = new Map();

function getCurrentStep() {
  return APP_STEPS[state.stepIndex];
}

function getSelectedOption(stepKey) {
  return state.selections[stepKey] || null;
}

function setLayerImage(element, imagePath) {
  if (imagePath) {
    element.src = imagePath;
    element.style.display = "block";
  } else {
    element.removeAttribute("src");
    element.style.display = "none";
  }
}

function getImageUrl(element) {
  return element.getAttribute("src") || "";
}

function clearLayerTransition(transitionElement) {
  const timer = layerTransitionTimers.get(transitionElement.id);

  if (timer) {
    clearTimeout(timer);
    layerTransitionTimers.delete(transitionElement.id);
  }
}

function getLayerRequestKey(baseElement, transitionElement) {
  return `${baseElement.id}::${transitionElement.id}`;
}

function createLayerRequestId(baseElement, transitionElement) {
  const requestKey = getLayerRequestKey(baseElement, transitionElement);
  const requestId = (layerTransitionRequests.get(requestKey) || 0) + 1;
  layerTransitionRequests.set(requestKey, requestId);
  return { requestKey, requestId };
}

function isLatestLayerRequest(requestKey, requestId) {
  return layerTransitionRequests.get(requestKey) === requestId;
}

function preloadImage(imagePath) {
  if (!imagePath) {
    return Promise.resolve();
  }

  if (imagePreloadCache.has(imagePath)) {
    return imagePreloadCache.get(imagePath);
  }

  const preloadPromise = new Promise((resolve) => {
    const image = new Image();

    image.onload = async () => {
      try {
        if (typeof image.decode === "function") {
          await image.decode();
        }
      } catch (error) {
        // decode can reject even when the image is usable, so we continue.
      }

      resolve();
    };

    image.onerror = () => {
      resolve();
    };

    image.src = imagePath;

    if (image.complete) {
      image.onload();
    }
  });

  imagePreloadCache.set(imagePath, preloadPromise);
  return preloadPromise;
}

async function setAnimatedLayer(baseElement, transitionElement, imagePath, useTransition = false) {
  const currentBaseImage = getImageUrl(baseElement);
  const currentTransitionImage = getImageUrl(transitionElement);
  const visibleImage = transitionElement.style.display !== "none" && currentTransitionImage
    ? currentTransitionImage
    : currentBaseImage;
  const { requestKey, requestId } = createLayerRequestId(baseElement, transitionElement);

  clearLayerTransition(transitionElement);

  if (visibleImage === imagePath) {
    if (!currentBaseImage) {
      setLayerImage(baseElement, imagePath);
    }
    return;
  }

  if (!useTransition) {
    if (imagePath) {
      await preloadImage(imagePath);
    }

    if (!isLatestLayerRequest(requestKey, requestId)) {
      return;
    }

    setLayerImage(baseElement, imagePath);
    setLayerImage(transitionElement, null);
    transitionElement.classList.remove("is-visible");
    return;
  }

  if (!imagePath) {
    if (!visibleImage) {
      setLayerImage(baseElement, null);
      setLayerImage(transitionElement, null);
      transitionElement.classList.remove("is-visible");
      return;
    }

    setLayerImage(transitionElement, visibleImage);
    setLayerImage(baseElement, null);
    transitionElement.classList.add("is-visible");
    void transitionElement.offsetWidth;
    transitionElement.classList.remove("is-visible");

    const fadeOutTimer = window.setTimeout(() => {
      setLayerImage(transitionElement, null);
      transitionElement.classList.remove("is-visible");
      layerTransitionTimers.delete(transitionElement.id);
    }, 200);

    layerTransitionTimers.set(transitionElement.id, fadeOutTimer);
    return;
  }

  await preloadImage(imagePath);

  if (!isLatestLayerRequest(requestKey, requestId)) {
    return;
  }

  if (!currentBaseImage) {
    setLayerImage(baseElement, imagePath);
    setLayerImage(transitionElement, null);
    transitionElement.classList.remove("is-visible");
    return;
  }

  setLayerImage(transitionElement, imagePath);
  transitionElement.classList.remove("is-visible");
  void transitionElement.offsetWidth;
  transitionElement.classList.add("is-visible");

  const fadeInTimer = window.setTimeout(() => {
    setLayerImage(baseElement, imagePath);
    setLayerImage(transitionElement, null);
    transitionElement.classList.remove("is-visible");
    layerTransitionTimers.delete(transitionElement.id);
  }, 200);

  layerTransitionTimers.set(transitionElement.id, fadeInTimer);
}

function getPanel8Options() {
  return ASSETS.panel8 || [];
}

function getEmotionOptions() {
  const action = getSelectedOption("action");
  if (!action) return [];
  return ASSETS.emotionByAction[action.id] || [];
}

function getWindowImage() {
  const phrase = getSelectedOption("phrase");
  const bubble = getSelectedOption("bubble");

  if (!phrase || !bubble) return null;
  if (!phrase.imagesByBubble) return null;

  return phrase.imagesByBubble[bubble.id] || null;
}

function getStepTitle(step) {
  if (step.key !== "panel8") {
    return step.title;
  }

  const story = getSelectedOption("story");

  if (!story) {
    return step.title;
  }

  const panel8TitleByStory = {
    "in-door": "Выбери кадр финала, если Гриша в начале вошёл в дверь",
    "in-hole": "Выбери кадр финала, если Гриша в начале попал в яму",
    "in-teleport": "Выбери кадр финала, если Гриша в начале телепортировался"
  };

  return panel8TitleByStory[story.id] || step.title;
}

/* НОВОЕ:
   Определяем базовую сцену для превью/результата.
   - если выбрана эмоция → берём сцену действие+эмоция
   - иначе если выбрано действие → берём сцену действие
   - иначе ничего
*/

function renderHeader() {
  const step = getCurrentStep();
  stepTitle.textContent = getStepTitle(step);
  stepHint.textContent = step.hint || "";
}

function createOptionCard(option, stepKey) {
  const selected = getSelectedOption(stepKey);
  const isSelected = selected && selected.id === option.id;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "optionCard";
  button.dataset.stepKey = stepKey;
  button.dataset.optionId = option.id;

const textOnlySteps = ["action", "emotion", "effect", "sound", "bubble"];
const hideLabelSteps = ["story", "panel8"];
const hideLabelForImageSteps = ["sound"];

const hideImage = textOnlySteps.includes(stepKey);
const hideLabel =
  hideLabelSteps.includes(stepKey) ||
  (hideLabelForImageSteps.includes(stepKey) && option.id !== "none");

  if (!option.image || hideImage) {
    button.classList.add("optionCard--textOnly");
  }

  if (isSelected) {
    button.classList.add("optionCard--selected");
  }

  if (option.image && !hideImage) {
    button.innerHTML = `
      <div class="optionCard__imageWrap">
        <img class="optionCard__image" src="${option.image}" alt="${option.label}">
      </div>
      ${hideLabel ? "" : `<div class="optionCard__label">${option.label}</div>`}
    `;
  } else {
    button.innerHTML = `
      <div class="optionCard__label">${option.label}</div>
    `;
  }

  button.addEventListener("click", () => {
    handleSelection(stepKey, option);
  });

  return button;
}

function syncSelectedOptionCards(stepKey) {
  const selected = getSelectedOption(stepKey);
  const optionCards = optionsContainer.querySelectorAll(".optionCard");

  optionCards.forEach((card) => {
    const isSelected = Boolean(selected) && card.dataset.optionId === selected.id;
    card.classList.toggle("optionCard--selected", isSelected);
  });
}

function handleSelection(stepKey, option) {
  const prevStory = getSelectedOption("story");
  const prevAction = getSelectedOption("action");

  state.selections[stepKey] = option;

  if (stepKey === "story" && prevStory && prevStory.id !== option.id) {
    delete state.selections.panel8;
  }

  if (stepKey === "action" && prevAction && prevAction.id !== option.id) {
    delete state.selections.emotion;
  }

  syncSelectedOptionCards(stepKey);
  renderButtons();
  renderEndingPreview();
  renderStepWarning();
  updateScene();
}

function renderOptions() {
  const step = getCurrentStep();
  optionsContainer.innerHTML = "";

  let optionsToRender = step.options;

  if (step.key === "panel8") {
    optionsToRender = getPanel8Options();
  }

  if (step.key === "emotion") {
    optionsToRender = getEmotionOptions();
  }

  optionsToRender.forEach((option) => {
    const card = createOptionCard(option, step.key);
    optionsContainer.appendChild(card);
  });
}

function renderButtons() {
  const currentStep = getCurrentStep();
  const hasSelection = Boolean(getSelectedOption(currentStep.key));

  backBtn.style.visibility = state.stepIndex === 0 ? "hidden" : "visible";
  nextBtn.disabled = !hasSelection;
  nextBtn.setAttribute(
    "aria-label",
    state.stepIndex === APP_STEPS.length - 1 ? "Готово" : "Дальше"
  );
}

function renderEndingPreview() {
  const ending = getSelectedOption("ending");

  if (state.stepIndex >= 3 && ending) {
    endingPreview.hidden = false;
    endingPreviewText.textContent = ending.label;
  } else {
    endingPreview.hidden = true;
    endingPreviewText.textContent = "";
  }
}

function renderStepWarning() {
  const currentStep = getCurrentStep();

  stepWarning.hidden = true;
  stepWarningText.textContent = "";

  if (currentStep.key !== "panel8") return;

  const story = getSelectedOption("story");
  const panel8 = getSelectedOption("panel8");

  if (!story || !panel8) return;

  const storyType = story.id.replace("in-", "");
  const panelType = panel8.id.replace("exit-", "");

  if (storyType !== panelType) {
    stepWarning.hidden = false;
    stepWarningText.textContent = "Ой! Этот кадр не совпадает с началом…";
  }
}

function renderLayoutMode() {
  workspace.classList.remove("workspace--story");
  workspace.classList.remove("workspace--ending");
  workspace.classList.remove("workspace--phrase");
  workspace.classList.remove("workspace--textChoices");
  workspace.classList.remove("workspace--effectChoices");
  workspace.classList.remove("workspace--soundChoices");
  workspace.classList.remove("workspace--bubbleChoices");

  const stepKey = getCurrentStep().key;

  if (stepKey === "story" || stepKey === "panel8") {
    workspace.classList.add("workspace--story");
  }

  if (stepKey === "ending") {
    workspace.classList.add("workspace--ending");
  }

  if (stepKey === "action" || stepKey === "emotion" || stepKey === "bubble") {
  workspace.classList.add("workspace--textChoices");
}

if (stepKey === "bubble") {
  workspace.classList.add("workspace--bubbleChoices");
}

  if (stepKey === "effect") {
    workspace.classList.add("workspace--effectChoices");
  }

  if (stepKey === "sound") {
    workspace.classList.add("workspace--soundChoices");
  }

  if (stepKey === "phrase") {
    workspace.classList.add("workspace--phrase");

    if (stepKey === "bubble") {
  workspace.classList.add("workspace--bubbleChoices");
}
  }
}

function updateScene() {
  const effect = getSelectedOption("effect");
  const sound = getSelectedOption("sound");
  const bubble = getSelectedOption("bubble");
  const windowImage = getWindowImage();
  const sceneImage = getSceneImage();

  setAnimatedLayer(sceneBackground, sceneCharacter, sceneImage, true);
  setAnimatedLayer(sceneEffect, sceneEffectTransition, effect && effect.id !== "none" ? effect.image : null, true);
  setAnimatedLayer(sceneSound, sceneSoundTransition, sound && sound.id !== "none" ? sound.image : null, true);
  setAnimatedLayer(sceneBubble, sceneBubbleTransition, windowImage ? null : (bubble ? bubble.image : null), true);
  setAnimatedLayer(sceneWindow, sceneWindowTransition, windowImage, true);
}

function renderResultScreen() {
  const story = getSelectedOption("story");
  const panel8 = getSelectedOption("panel8");
  const effect = getSelectedOption("effect");
  const sound = getSelectedOption("sound");
  const bubble = getSelectedOption("bubble");
  const windowImage = getWindowImage();
  const sceneImage = getSceneImage();

  // Панель 7 = картинка с шага 1
  setLayerImage(resultStoryImage, story ? story.image : null);

  // Панель 8 = картинка с шага 2
  setLayerImage(resultPanel8Image, panel8 ? panel8.image : null);

  // Панель 9 = собранная сцена
  setAnimatedLayer(resultBackground, resultCharacter, sceneImage);

  setLayerImage(resultEffect, effect && effect.id !== "none" ? effect.image : null);
  setLayerImage(resultSound, sound && sound.id !== "none" ? sound.image : null);
  setLayerImage(resultBubble, windowImage ? null : (bubble ? bubble.image : null));
  setLayerImage(resultWindow, windowImage);
}

function showBuilderScreen() {
  builderScreen.hidden = false;
  resultScreen.hidden = true;
}

function showResultScreen() {
  builderScreen.hidden = true;
  resultScreen.hidden = false;
}

function render() {
  showBuilderScreen();
  renderHeader();
  renderOptions();
  renderButtons();
  renderEndingPreview();
  renderStepWarning();
  renderLayoutMode();
  updateScene();
}

function finishComic() {
  renderResultScreen();
  showResultScreen();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function makeComicCanvas() {
  return await html2canvas(comicExport, {
    backgroundColor: "#ffffff",
    scale: 2,
    useCORS: true
  });
}

async function downloadComic() {
  const canvas = await makeComicCanvas();
  const link = document.createElement("a");
  link.download = "my-comic.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function resetApp() {
  state.stepIndex = 0;
  state.selections = {};
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

backBtn.addEventListener("click", () => {
  if (state.stepIndex > 0) {
    state.stepIndex -= 1;
    render();
  }
});

nextBtn.addEventListener("click", () => {
  const currentStep = getCurrentStep();
  const hasSelection = Boolean(getSelectedOption(currentStep.key));

  if (!hasSelection) return;

  if (state.stepIndex < APP_STEPS.length - 1) {
    state.stepIndex += 1;
    render();
  } else {
    finishComic();
  }
});

restartBtn.addEventListener("click", resetApp);
downloadBtn.addEventListener("click", downloadComic);

render();

function getSceneImage() {
  const action = getSelectedOption("action");
  const emotion = getSelectedOption("emotion");

  if (!action) return "assets/backgrounds/background.png";

  if (emotion) {
    const emotionOptions = ASSETS.emotionByAction[action.id] || [];
    const found = emotionOptions.find(item => item.id === emotion.id);
    return found ? found.image : ASSETS.action[action.id].image;
  }

  return ASSETS.action[action.id].image;
}
