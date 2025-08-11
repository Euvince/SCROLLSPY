
// Écouter le redimensionement de la fenêtre sur l'axe Y et actualiser l'observer en fonction
// La fonction debounce pour éviter trop de calculs

/* LE PLUS IMPORTANT À NOTER POUR CE GENRE D'EXO, C'EST D'UTILISER UNE BARRE HORIZONTALE DE 1px COMME ROOTMARGIN(Zone de délimitation) POUR LA JUSTESSE PARFAITE
mais je ne l'ai pas fait */

const ratio = 0

const options = {
    root : null,
    rootMagin :'0px',
    threshold : ratio
}

/**
 * 
 * @param {IntersectionObserverEntry} entries
 * @param {IntersectionObserver} observer
 */
const intersectObserverForCards = (entries, observer) => {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            entry.target.classList.remove('reveal')
            entry.target.classList.add('reveal-visible')
            // observer.unobserve(entry)
        }
    }
}


/**
 *
 * @param {HTMLElement} target 
 */
function activateLink (target) {
    const id = target.getAttribute('id')
    const navBarLink = document.querySelector(`a[href="#${id}"]`)
    if (navBarLink === null) return null
    navBarLink
        .parentElement
        .querySelectorAll('.active-link')
            .forEach((link) => {
                link.classList.remove('active-link')
            })
    navBarLink.classList.add('active-link')
}


/**
 * Méthode non utilisée
 * @param {HTMLElement} target 
 */
function desactivateLink (target) {
    const id = target.getAttribute('id')
    const navBarLink = document.querySelector(`a[href="#${id}"]`)
    if (navBarLink === null) return null
    navBarLink.classList.remove('active-link')
}


/**
 * 
 * @param {IntersectionObserverEntry} entries
 * @param {IntersectionObserver} observer
 */
const intersectObserverForSections = (entries, observer) => {
    for (const entry of entries) {
        if (entry.isIntersecting) {
            activateLink(entry.target)
            // observer.unobserve(entry)
        }
        else {
            const sectionId = entry.target.getAttribute('id')
            const navBarLink = document.querySelector(`a[href="#${sectionId}"]`)
            navBarLink.classList.remove('active-link')
        }
    }
}

const observer1 = new IntersectionObserver(intersectObserverForCards/* , options */)

// const twoCards = document.querySelectorAll('.reveal')

// twoCards.forEach((element) => observer.observe(element))

const reveals = document.querySelectorAll('[class*="reveal-"]')

reveals.forEach((element) => observer1.observe(element))


//----------------------------------------------------------------------------------------


const observer2 = new IntersectionObserver(intersectObserverForSections/* , options */)

const sections = document.querySelectorAll('[id*="section-"]')

sections.forEach((element) => observer2.observe(element))