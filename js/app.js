(() => {
  "use strict";

  const authView = document.querySelector("#auth-view");
  const loginForm = document.querySelector("#login-form");
  const authMessage = document.querySelector("#auth-message");
  const appHeader = document.querySelector(".site-header");
  const appMain = document.querySelector("#app-main");
  const appFooter = document.querySelector(".site-footer");
  const grid = document.querySelector("#recipe-grid");
  const count = document.querySelector("#recipe-count");
  const emptyState = document.querySelector("#empty-state");
  const listView = document.querySelector("#list-view");
  const formView = document.querySelector("#form-view");
  const form = document.querySelector("#recipe-form");
  const ingredientsList = document.querySelector("#ingredients-list");
  const stepsList = document.querySelector("#steps-list");
  const dialog = document.querySelector("#recipe-dialog");
  const detail = document.querySelector("#recipe-detail");
  const toast = document.querySelector("#toast");
  let toastTimer;

  let recipes = [...window.RECIPE_STARTERS];

  // Escapamos el contenido del usuario antes de interpolarlo en el HTML de tarjetas y detalle.
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function renderRecipes() {
    count.textContent = recipes.length;
    emptyState.hidden = recipes.length !== 0;
    grid.hidden = recipes.length === 0;
    grid.innerHTML = recipes.map((recipe, index) => `
      <button class="recipe-card" type="button" data-recipe-id="${escapeHTML(recipe.id)}" style="--card-index:${index % 6}" aria-label="Ver receta: ${escapeHTML(recipe.title)}">
        <span class="card-topline"><span class="card-category">${escapeHTML(recipe.category)}</span><span class="card-arrow" aria-hidden="true">↗</span></span>
        <span class="card-title">${escapeHTML(recipe.title)}</span>
        <span class="card-meta"><span><span aria-hidden="true">◷</span> ${escapeHTML(recipe.time)} min</span><span><span aria-hidden="true">♧</span> ${escapeHTML(recipe.servings)} porciones</span></span>
      </button>`).join("");
  }

  function normalizeRecipe(row) {
    return {
      id: row.id,
      title: row.title,
      category: row.category,
      time: row.time_minutes,
      servings: row.servings,
      ingredients: Array.isArray(row.ingredients) ? row.ingredients : [],
      steps: Array.isArray(row.steps) ? row.steps : []
    };
  }

  function setSignedIn(isSignedIn) {
    authView.hidden = isSignedIn;
    appHeader.hidden = !isSignedIn;
    appMain.hidden = !isSignedIn;
    appFooter.hidden = !isSignedIn;
  }

  async function loadRecipes() {
    const { data, error } = await window.recipeDb
      .from("recipes")
      .select("id, title, category, time_minutes, servings, ingredients, steps, created_at")
      .order("created_at", { ascending: false });

    if (error) {
      showToast("No se pudieron cargar las recetas desde Supabase.");
      console.error("Error al consultar recipes:", error.message);
      return;
    }

    // RLS limita esta consulta a las recetas del usuario autenticado.
    recipes = [...data.map(normalizeRecipe), ...window.RECIPE_STARTERS];
    renderRecipes();
  }

  function openRecipe(recipe) {
    const ingredients = recipe.ingredients.map((ingredient) => `
      <li><span class="ingredient-amount">${escapeHTML([ingredient.amount, ingredient.unit].filter(Boolean).join(" "))}</span><span>${escapeHTML(ingredient.name)}</span></li>`).join("");
    const steps = recipe.steps.map((step, index) => `
      <li><span class="detail-step-number">${String(index + 1).padStart(2, "0")}</span><p>${escapeHTML(step)}</p></li>`).join("");
    detail.innerHTML = `
      <p class="eyebrow eyebrow-muted">${escapeHTML(recipe.category)} <span class="detail-dot">·</span> ${escapeHTML(recipe.time)} MIN</p>
      <h2 id="detail-title">${escapeHTML(recipe.title)}</h2>
      <p class="detail-servings">Receta para <strong>${escapeHTML(recipe.servings)} porciones</strong></p>
      <div class="detail-columns">
        <section><h3>Ingredientes <span>${recipe.ingredients.length}</span></h3><ul class="detail-ingredients">${ingredients}</ul></section>
        <section><h3>Preparación <span>${String(recipe.steps.length).padStart(2, "0")} pasos</span></h3><ol class="detail-steps">${steps}</ol></section>
      </div>`;
    dialog.showModal();
  }

  function showForm() {
    listView.hidden = true;
    formView.hidden = false;
    document.querySelector("[data-view-link='list']").classList.remove("is-active");
    form.elements.title.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showList() {
    formView.hidden = true;
    listView.hidden = false;
    document.querySelector("[data-view-link='list']").classList.add("is-active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function ingredientRow() {
    const row = document.createElement("div");
    row.className = "ingredient-row";
    row.innerHTML = `<input aria-label="Cantidad" type="text" placeholder="Cant." maxlength="24"><input aria-label="Unidad" type="text" placeholder="Unidad" maxlength="20"><input aria-label="Ingrediente" type="text" placeholder="Ej. harina" maxlength="100" required><button class="remove-row" type="button" aria-label="Quitar ingrediente">×</button>`;
    row.querySelector(".remove-row").addEventListener("click", () => {
      if (ingredientsList.children.length > 1) row.remove();
      else row.querySelectorAll("input").forEach((input) => { input.value = ""; });
    });
    return row;
  }

  function stepRow() {
    const row = document.createElement("div");
    row.className = "step-row";
    row.innerHTML = `<span class="step-row-number"></span><textarea aria-label="Descripción del paso" placeholder="Contá qué hay que hacer…" rows="2" maxlength="600" required></textarea><button class="remove-row" type="button" aria-label="Quitar paso">×</button>`;
    row.querySelector(".remove-row").addEventListener("click", () => {
      if (stepsList.children.length > 1) row.remove();
      else row.querySelector("textarea").value = "";
      updateStepNumbers();
    });
    return row;
  }

  function updateStepNumbers() {
    [...stepsList.children].forEach((row, index) => {
      row.querySelector(".step-row-number").textContent = String(index + 1).padStart(2, "0");
    });
  }

  function resetBuilder() {
    ingredientsList.replaceChildren(ingredientRow());
    stepsList.replaceChildren(stepRow());
    updateStepNumbers();
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  grid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-recipe-id]");
    if (card) openRecipe(recipes.find((recipe) => recipe.id === card.dataset.recipeId));
  });

  document.querySelectorAll("[data-show-form]").forEach((button) => button.addEventListener("click", showForm));
  document.querySelectorAll("[data-show-list], [data-view-link='list']").forEach((button) => button.addEventListener("click", (event) => {
    if (button.matches("a")) event.preventDefault();
    showList();
  }));
  document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  document.querySelector("#add-ingredient").addEventListener("click", () => ingredientsList.append(ingredientRow()));
  document.querySelector("#add-step").addEventListener("click", () => {
    stepsList.append(stepRow());
    updateStepNumbers();
  });

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    authMessage.textContent = "";
    const submitButton = loginForm.querySelector("button[type='submit']");
    submitButton.disabled = true;
    submitButton.textContent = "Ingresando…";

    const credentials = new FormData(loginForm);
    const { error } = await window.recipeDb.auth.signInWithPassword({
      email: credentials.get("email").trim(),
      password: credentials.get("password")
    });

    submitButton.disabled = false;
    submitButton.innerHTML = 'Iniciar sesión <span aria-hidden="true">↗</span>';
    if (error) {
      authMessage.textContent = "No se pudo iniciar sesión. Revisá el email y la contraseña.";
      return;
    }

    setSignedIn(true);
    await loadRecipes();
  });

  document.querySelector("#sign-out").addEventListener("click", async () => {
    const { error } = await window.recipeDb.auth.signOut();
    if (error) {
      showToast("No se pudo cerrar la sesión.");
      return;
    }
    recipes = [...window.RECIPE_STARTERS];
    renderRecipes();
    setSignedIn(false);
    loginForm.reset();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const ingredientRows = [...ingredientsList.children];
    const stepRows = [...stepsList.children];
    const ingredients = ingredientRows.map((row) => {
      const inputs = row.querySelectorAll("input");
      return { amount: inputs[0].value.trim(), unit: inputs[1].value.trim(), name: inputs[2].value.trim() };
    }).filter((ingredient) => ingredient.name);
    const steps = stepRows.map((row) => row.querySelector("textarea").value.trim()).filter(Boolean);
    const recipe = {
      title: data.get("title").trim(),
      category: data.get("category").trim(),
      time: Number(data.get("time")),
      servings: Number(data.get("servings")),
      ingredients,
      steps
    };
    const { data: userData, error: userError } = await window.recipeDb.auth.getUser();
    if (userError || !userData.user) {
      showToast("Tu sesión venció. Volvé a iniciar sesión.");
      return;
    }

    const { data: savedRecipe, error } = await window.recipeDb
      .from("recipes")
      .insert({
        user_id: userData.user.id,
        title: recipe.title,
        category: recipe.category,
        time_minutes: recipe.time,
        servings: recipe.servings,
        ingredients: recipe.ingredients,
        steps: recipe.steps
      })
      .select("id, title, category, time_minutes, servings, ingredients, steps, created_at")
      .single();

    if (error) {
      showToast("No se pudo guardar en Supabase. Revisá la conexión y las políticas RLS.");
      console.error("Error al guardar recipe:", error.message);
      return;
    }

    recipes = [normalizeRecipe(savedRecipe), ...recipes];
    renderRecipes();
    form.reset();
    resetBuilder();
    showList();
    showToast("Receta guardada en tu recetario.");
  });

  // Futuro: antes de mostrar detalle, escalar ingredient.amount usando porciones elegidas / recipe.servings.
  // Futuro: aplicar búsqueda y filtros sobre `recipes` sin acoplarlos a la capa de almacenamiento.
  resetBuilder();
  renderRecipes();

  if (!window.recipeDb) {
    authMessage.textContent = "No se pudo inicializar Supabase. Revisá la configuración del proyecto.";
    return;
  }

  window.recipeDb.auth.getSession().then(async ({ data, error }) => {
    if (error) {
      authMessage.textContent = "No se pudo verificar la sesión. Recargá la página.";
      return;
    }
    if (data.session) {
      setSignedIn(true);
      await loadRecipes();
    } else {
      setSignedIn(false);
    }
  });
})();
