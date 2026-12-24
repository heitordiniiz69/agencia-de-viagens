/* =====================================================
   ELI EXPEDIÇÕES
   JavaScript principal do site
   ===================================================== */

/*
  IMPORTANTE:
  - Os pacotes abaixo são exemplos demonstrativos.
  - Troque imagens, preços, datas e informações antes
    de publicar o site.
  - Configure os contatos reais da agência.
  - Este projeto não possui sistema de pagamento
    nem confirmação automática de reservas.
*/

const CONFIG = {
    whatsapp: "43998072771",
    email: "expedicaosoelas@gmail.com",
    instagram: "https://www.instagram.com/expedicaosoelas?hvrq=MWV0Y3dsbnFtdm4zaA==",
    
};

// =====================================================
// PACOTES DEMONSTRATIVOS
// =====================================================

const packages = [
    {
        id: 1,
        name: "Praias de Maceió",
        destination: "Maceió - AL",
        category: "praia",
        price: 1899,
        duration: "5 dias",
        date: "Consulte as datas disponíveis",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900",
        description: "Uma experiência especial para aproveitar praias paradisíacas e paisagens incríveis.",
        itinerary: [
            "Dia 1: Chegada e acomodação.",
            "Dia 2: Passeio pelas praias da região.",
            "Dia 3: Dia livre para aproveitar o destino.",
            "Dia 4: Passeio turístico.",
            "Dia 5: Retorno."
        ],
        includes: [
            "Hospedagem",
            "Café da manhã",
            "Transporte conforme pacote"
        ],
        excludes: [
            "Alimentação não mencionada",
            "Passeios opcionais",
            "Despesas pessoais"
        ]
    },
    {
        id: 2,
        name: "Gramado e Canela",
        destination: "Serra Gaúcha - RS",
        category: "serra",
        price: 2299,
        duration: "4 dias",
        date: "Consulte as datas disponíveis",
        image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
        description: "Conheça o charme da Serra Gaúcha, com paisagens lindas e atrações especiais.",
        itinerary: [
            "Dia 1: Chegada e acomodação.",
            "Dia 2: Conhecendo Gramado.",
            "Dia 3: Passeio por Canela.",
            "Dia 4: Retorno."
        ],
        includes: [
            "Hospedagem",
            "Café da manhã",
            "Transporte conforme pacote"
        ],
        excludes: [
            "Ingressos de atrações",
            "Almoço e jantar",
            "Despesas pessoais"
        ]
    },
    {
        id: 3,
        name: "Rio de Janeiro",
        destination: "Rio de Janeiro - RJ",
        category: "cidade",
        price: 1599,
        duration: "3 dias",
        date: "Consulte as datas disponíveis",
        image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=900",
        description: "Descubra os pontos turísticos e as paisagens marcantes da cidade maravilhosa.",
        itinerary: [
            "Dia 1: Chegada e acomodação.",
            "Dia 2: Passeios turísticos.",
            "Dia 3: Retorno."
        ],
        includes: [
            "Hospedagem",
            "Café da manhã",
            "Transporte conforme pacote"
        ],
        excludes: [
            "Ingressos turísticos",
            "Alimentação não mencionada",
            "Despesas pessoais"
        ]
    },
    {
        id: 4,
        name: "Foz do Iguaçu",
        destination: "Foz do Iguaçu - PR",
        category: "aventura",
        price: 1299,
        duration: "3 dias",
        date: "Consulte as datas disponíveis",
        image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900",
        description: "Explore uma das paisagens naturais mais impressionantes do Brasil.",
        itinerary: [
            "Dia 1: Chegada e acomodação.",
            "Dia 2: Visita às Cataratas.",
            "Dia 3: Retorno."
        ],
        includes: [
            "Hospedagem",
            "Café da manhã",
            "Transporte conforme pacote"
        ],
        excludes: [
            "Ingressos",
            "Alimentação não mencionada",
            "Despesas pessoais"
        ]
    }
];

// =====================================================
// ELEMENTOS DO SITE
// =====================================================

const packageGrid = document.getElementById("packageGrid");
const searchInput = document.getElementById("searchDestination");
const categoryFilter = document.getElementById("categoryFilter");
const priceFilter = document.getElementById("priceFilter");

const packageModal = document.getElementById("packageModal");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");

const bookingModal = document.getElementById("bookingModal");
const bookingForm = document.getElementById("bookingForm");

// =====================================================
// FUNÇÕES GERAIS
// =====================================================

function formatCurrency(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}

function showNotification(message) {
    const notification = document.getElementById("notification");

    if (!notification) return;

    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(showNotification.timer);

    showNotification.timer = setTimeout(() => {
        notification.classList.remove("show");
    }, 3500);
}

// =====================================================
// CARREGAMENTO DOS PACOTES
// =====================================================

function renderPackages(list = packages) {
    if (!packageGrid) return;

    if (list.length === 0) {
        packageGrid.innerHTML = `
            <p class="empty-message">
                Nenhum pacote encontrado.
                Tente alterar os filtros.
            </p>
        `;
        return;
    }

    packageGrid.innerHTML = list.map(pkg => `
        <article class="package-card">

            <div class="package-image">
                <img
                    src="${escapeHTML(pkg.image)}"
                    alt="${escapeHTML(pkg.name)}"
                    loading="lazy"
                >

                <span class="package-category">
                    ${escapeHTML(pkg.category)}
                </span>
            </div>

            <div class="package-info">

                <span class="package-location">
                    <i class="fa-solid fa-location-dot"></i>
                    ${escapeHTML(pkg.destination)}
                </span>

                <h3>${escapeHTML(pkg.name)}</h3>

                <p class="package-description">
                    ${escapeHTML(pkg.description)}
                </p>

                <div class="package-details">
                    <span>
                        <i class="fa-regular fa-clock"></i>
                        ${escapeHTML(pkg.duration)}
                    </span>
                </div>

                <div class="package-bottom">

                    <div class="package-price">
                        <small>A partir de</small>
                        <strong>${formatCurrency(pkg.price)}</strong>
                        <small>por pessoa</small>
                    </div>

                    <button
                        class="btn-details"
                        data-details="${pkg.id}"
                        type="button"
                    >
                        Ver detalhes
                    </button>

                </div>

            </div>
        </article>
    `).join("");
}

// =====================================================
// FILTROS E BUSCA
// =====================================================

function filterPackages() {
    const search = searchInput?.value
        .trim()
        .toLowerCase() || "";

    const category = categoryFilter?.value || "todos";
    const price = priceFilter?.value || "todos";

    let filtered = packages.filter(pkg => {

        const matchesSearch =
            pkg.name.toLowerCase().includes(search) ||
            pkg.destination.toLowerCase().includes(search);

        const matchesCategory =
            category === "todos" ||
            pkg.category === category;

        let matchesPrice = true;

        if (price === "ate1500") {
            matchesPrice = pkg.price <= 1500;
        } else if (price === "1500a2500") {
            matchesPrice =
                pkg.price > 1500 && pkg.price <= 2500;
        } else if (price === "acima2500") {
            matchesPrice = pkg.price > 2500;
        }

        return matchesSearch && matchesCategory && matchesPrice;
    });

    renderPackages(filtered);
}

searchInput?.addEventListener("input", filterPackages);
categoryFilter?.addEventListener("change", filterPackages);
priceFilter?.addEventListener("change", filterPackages);

// Botão de limpar filtros
document.getElementById("clearFilters")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "todos";
    if (priceFilter) priceFilter.value = "todos";

    renderPackages();
});

// =====================================================
// MODAL DE DETALHES
// =====================================================

function openPackageDetails(id) {
    const pkg = packages.find(item => item.id === Number(id));

    if (!pkg || !packageModal || !modalContent) return;

    modalContent.innerHTML = `
        <div class="modal-package">

            <img
                src="${escapeHTML(pkg.image)}"
                alt="${escapeHTML(pkg.name)}"
            >

            <h2>${escapeHTML(pkg.name)}</h2>

            <p>${escapeHTML(pkg.destination)}</p>

            <p>${escapeHTML(pkg.description)}</p>

            <h3>Informações do pacote</h3>

            <p><strong>Duração:</strong> ${escapeHTML(pkg.duration)}</p>

            <p><strong>Data:</strong> ${escapeHTML(pkg.date)}</p>

            <p><strong>Valor por pessoa:</strong>
                ${formatCurrency(pkg.price)}
            </p>

            <h3>Roteiro</h3>

            <ul>
                ${pkg.itinerary.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <h3>O que está incluso</h3>

            <ul>
                ${pkg.includes.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <h3>O que não está incluso</h3>

            <ul>
                ${pkg.excludes.map(item =>
                    `<li>${escapeHTML(item)}</li>`
                ).join("")}
            </ul>

            <button
                type="button"
                class="btn-primary"
                data-book="${pkg.id}"
            >
                Solicitar reserva
            </button>

            <p class="modal-disclaimer">
                Valores e disponibilidade sujeitos à confirmação
                pela agência.
            </p>

        </div>
    `;

    packageModal.classList.add("active");
    document.body.classList.add("modal-open");
}

function closePackageDetails() {
    packageModal?.classList.remove("active");
    document.body.classList.remove("modal-open");
}

closeModal?.addEventListener("click", closePackageDetails);

packageModal?.addEventListener("click", event => {
    if (event.target === packageModal) {
        closePackageDetails();
    }
});

// =====================================================
// MODAL DE RESERVA
// =====================================================

let selectedPackage = null;

function openBooking(id) {
    selectedPackage = packages.find(
        item => item.id === Number(id)
    );

    if (!selectedPackage || !bookingModal) return;

    const selectedInput = document.getElementById("selectedPackage");
    const selectedName = document.getElementById("selectedPackageName");

    if (selectedInput) selectedInput.value = selectedPackage.id;
    if (selectedName) selectedName.textContent = selectedPackage.name;

    if (bookingForm) bookingForm.reset();

    updateBookingTotal();

    closePackageDetails();

    bookingModal.classList.add("active");
    document.body.classList.add("modal-open");
}

function closeBookingModal() {
    bookingModal?.classList.remove("active");
    document.body.classList.remove("modal-open");
}

document.getElementById("closeBooking")?.addEventListener(
    "click",
    closeBookingModal
);

bookingModal?.addEventListener("click", event => {
    if (event.target === bookingModal) {
        closeBookingModal();
    }
});

// =====================================================
// CÁLCULO DO VALOR
// =====================================================

function updateBookingTotal() {
    if (!selectedPackage) return;

    const adults = Number(
        document.getElementById("adultCount")?.value || 1
    );

    const children = Number(
        document.getElementById("childCount")?.value || 0
    );

    // Regra demonstrativa:
    // Adultos e crianças pagam o mesmo valor por pessoa.
    const total = selectedPackage.price * (adults + children);

    const totalElement = document.getElementById("bookingTotal");

    if (totalElement) {
        totalElement.textContent = formatCurrency(total);
    }

    return total;
}

document.getElementById("adultCount")?.addEventListener(
    "input",
    updateBookingTotal
);

document.getElementById("childCount")?.addEventListener(
    "input",
    updateBookingTotal
);

// =====================================================
// ENVIO DA SOLICITAÇÃO PELO WHATSAPP
// =====================================================

bookingForm?.addEventListener("submit", event => {
    event.preventDefault();

    const errorElement = document.getElementById("bookingError");

    if (errorElement) errorElement.textContent = "";

    if (!selectedPackage) {
        if (errorElement) {
            errorElement.textContent = "Selecione um pacote.";
        }
        return;
    }

    const name = document.getElementById("customerName")?.value.trim();
    const phone = document.getElementById("customerPhone")?.value.trim();
    const email = document.getElementById("customerEmail")?.value.trim();
    const date = document.getElementById("bookingDate")?.value;
    const adults = Number(document.getElementById("adultCount")?.value);
    const children = Number(document.getElementById("childCount")?.value);
    const notes = document.getElementById("bookingNotes")?.value.trim();

    if (!name || !phone || !email || !date) {
        if (errorElement) {
            errorElement.textContent =
                "Preencha todos os campos obrigatórios.";
        }
        return;
    }

    if (!Number.isInteger(adults) || adults < 1 ||
        !Number.isInteger(children) || children < 0) {
        if (errorElement) {
            errorElement.textContent =
                "Confira a quantidade de passageiros.";
        }
        return;
    }

    const total = updateBookingTotal();

    const request = {
        id: Date.now(),
        customer: name,
        phone,
        email,
        packageName: selectedPackage.name,
        date,
        adults,
        children,
        total,
        notes,
        status: "Aguardando confirmação"
    };

    // Armazenamento apenas demonstrativo no navegador.
    // Não é um banco de dados e não é seguro para dados sensíveis.
    try {
        const previousRequests = JSON.parse(
            localStorage.getItem("eliBookingRequests") || "[]"
        );

        previousRequests.push(request);

        localStorage.setItem(
            "eliBookingRequests",
            JSON.stringify(previousRequests)
        );
    } catch (error) {
        console.warn("Não foi possível salvar a solicitação:", error);
    }

    const message = `
Olá! Gostaria de solicitar uma reserva.

PACOTE: ${selectedPackage.name}
DESTINO: ${selectedPackage.destination}

NOME: ${name}
TELEFONE: ${phone}
E-MAIL: ${email}

DATA DE INTERESSE: ${date}
ADULTOS: ${adults}
CRIANÇAS: ${children}

VALOR ESTIMADO: ${formatCurrency(total)}

OBSERVAÇÕES: ${notes || "Nenhuma"}

Gostaria de confirmar disponibilidade e condições.

STATUS: Solicitação pendente de confirmação.
    `;

    const whatsappNumber = CONFIG.whatsapp.replace(/\D/g, "");

    if (whatsappNumber.length < 12) {
        if (errorElement) {
            errorElement.textContent =
                "Configure o WhatsApp da agência no arquivo script.js.";
        }
        return;
    }

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    closeBookingModal();

    showNotification(
        "Solicitação preparada! Envie a mensagem pelo WhatsApp."
    );
});

// =====================================================
// MENU RESPONSIVO
// =====================================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle?.addEventListener("click", () => {
    navigation?.classList.toggle("active");
    menuToggle.classList.toggle("active");
});

navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle?.classList.remove("active");
    });
});

// =====================================================
// LINKS E CONTATOS
// =====================================================

function configureContactLinks() {
    const whatsappURL =
        `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}`;

    ["contactWhatsApp", "floatingWhatsApp", "footerWhatsApp"]
        .forEach(id => {
            const element = document.getElementById(id);

            if (element) {
                element.href = whatsappURL;
                element.target = "_blank";
                element.rel = "noopener noreferrer";
            }
        });

    const emailLink = document.getElementById("footerEmail");

    if (emailLink) {
        emailLink.href = `mailto:${CONFIG.email}`;
        emailLink.textContent = CONFIG.email;
    }

    const instagramLink = document.getElementById("instagramLink");
    const facebookLink = document.getElementById("facebookLink");

    if (instagramLink) instagramLink.href = CONFIG.instagram;
    if (facebookLink) facebookLink.href = CONFIG.facebook;
}

// =====================================================
// ANO AUTOMÁTICO
// =====================================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// =====================================================
// FECHAR MODAIS COM ESC
// =====================================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePackageDetails();
        closeBookingModal();
    }
});

// =====================================================
// INICIALIZAÇÃO
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
    renderPackages();
    configureContactLinks();
});