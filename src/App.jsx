import './App.css'

function App() {
	return (
		<div className="app">
			<header className="hero" id="inicio">
				<nav className="nav">
					<div className="logo">Web Propia</div>
					<div className="nav-links">
						<a href="#inicio">Inicio</a>
						<a href="#servicios">Servicios</a>
						<a href="#quienes">Quiénes somos</a>
						<a href="#testimonios">Testimonios</a>
						<a href="#contacto">Contacto</a>
					</div>
					<a className="btn btn-outline" href="#precios">Ver precios</a>
				</nav>

				<div className="hero-content">
					<div className="hero-text">
						<p className="badge">Desarrollador web · Chile</p>
						<h1>Tu página web moderna, rápida y lista para vender</h1>
						<p className="subtitle">
							Web Propia crea sitios profesionales para emprendedores y negocios que
							quieren presencia digital clara, atractiva y con enfoque en resultados.
						</p>
						<div className="hero-actions">
							<a className="btn" href="#contacto">Cotizar ahora</a>
							<a className="btn btn-ghost" href="#servicios">Ver servicios</a>
						</div>
					</div>
					<div className="hero-card">
						<h3>Entrega rápida</h3>
						<p>
							Diseño moderno, contenido optimizado y adaptación móvil. Tu web lista
							en pocos días con soporte cercano.
						</p>
						<ul>
							<li>Diseño 100% responsive</li>
							<li>SEO básico incluido</li>
							<li>Soporte post-lanzamiento</li>
						</ul>
					</div>
				</div>
			</header>

			<main>
				<section className="section" id="servicios">
					<div className="section-header">
						<h2>Servicios pensados para tu negocio</h2>
						<p>
							Ofrezco dos tipos de páginas web: una landing page para presentar tu
							oferta principal, o un sitio completo con 5 páginas para una marca con
							más contenido.
						</p>
					</div>
					<div className="features">
						<article>
							<h4>Branding y contenido</h4>
							<p>
								Te ayudo a definir mensajes claros, llamados a la acción efectivos y
								una identidad visual coherente con tu marca.
							</p>
						</article>
						<article>
							<h4>Diseño moderno</h4>
							<p>
								Interfaces limpias, tipografías elegantes y un estilo actual que
								transmite confianza desde el primer vistazo.
							</p>
						</article>
						<article>
							<h4>Optimización</h4>
							<p>
								Tu sitio será rápido, liviano y preparado para posicionarse mejor en
								buscadores con buenas prácticas de SEO.
							</p>
						</article>
					</div>
				</section>

				<section className="section" id="quienes">
					<div className="section-header">
						<h2>Quiénes somos</h2>
						<p>
							Web Propia nace para ayudar a emprendedores a tener presencia digital
							real, con sitios pensados para convertir visitas en clientes.
						</p>
					</div>
					<div className="two-column">
						<article className="about-card">
							<h4>Enfoque humano</h4>
							<p>
								Trabajo de forma cercana, entendiendo tu negocio y traduciendo tu
								propuesta de valor en textos claros y visuales impactantes.
							</p>
						</article>
						<article className="about-card">
							<h4>Proceso simple</h4>
							<p>
								Reunimos información clave, definimos estructura, diseño y contenido,
								y en pocos días tendrás una web lista para lanzar.
							</p>
						</article>
					</div>
				</section>

				<section className="section" id="testimonios">
					<div className="section-header">
						<h2>Testimonios</h2>
						<p>
							Clientes que necesitaban vender más y hoy cuentan con una web moderna
							que transmite confianza desde el primer vistazo.
						</p>
					</div>
					<div className="testimonial-grid">
						<article className="testimonial-card">
							<p className="quote">
								“Mi landing quedó impecable. Subieron las consultas en la primera
								semana y el proceso fue súper claro.”
							</p>
							<p className="author">Carolina M. · Servicios de belleza</p>
						</article>
						<article className="testimonial-card">
							<p className="quote">
								“La web de 5 páginas nos ayudó a ordenar la información y mostrar
								mejor nuestros servicios.”
							</p>
							<p className="author">Andrés R. · Consultora</p>
						</article>
						<article className="testimonial-card">
							<p className="quote">
								“Rápido, profesional y con diseño moderno. Me gustó que propusiera
								textos listos para publicar.”
							</p>
							<p className="author">Daniela P. · Emprendimiento</p>
						</article>
					</div>
				</section>

				<section className="section prices" id="precios">
					<div className="section-header">
						<h2>Planes y precios</h2>
						<p>Elige el plan que más se ajusta a tu etapa y objetivos.</p>
					</div>
					<div className="price-grid">
						<article className="price-card">
							<h3>Página sencilla</h3>
							<p className="price">150.000 CLP</p>
							<p className="price-desc">
								Una página única (landing page) ideal para promocionar un servicio o
								producto específico.
							</p>
							<ul>
								<li>1 página principal</li>
								<li>Secciones a medida</li>
								<li>Formulario de contacto</li>
							</ul>
							<a className="btn" href="#contacto">Quiero este plan</a>
						</article>
						<article className="price-card featured">
							<div className="tag">Más completo</div>
							<h3>Web de 5 páginas</h3>
							<p className="price">230.000 CLP</p>
							<p className="price-desc">
								Sitio corporativo con cinco páginas informativas para mostrar tu
								marca en detalle.
							</p>
							<ul>
								<li>Inicio</li>
								<li>Servicios</li>
								<li>Quiénes somos</li>
								<li>Testimonios</li>
								<li>Contacto</li>
							</ul>
							<a className="btn" href="#contacto">Quiero este plan</a>
						</article>
					</div>
				</section>

				<section className="section pages">
					<div className="section-header">
						<h2>Contenido del sitio de 5 páginas</h2>
						<p>
							Cada página tiene un enfoque específico y textos claros para explicar
							tu propuesta de valor.
						</p>
					</div>
					<div className="page-grid">
						<article className="page-card">
							<h4>Inicio</h4>
							<p>
								Presenta tu marca con un mensaje directo y un llamado a la acción
								claro. Aquí mostramos lo que haces, a quién ayudas y por qué elegirte.
							</p>
						</article>
						<article className="page-card">
							<h4>Servicios</h4>
							<p>
								Detalla tus soluciones con beneficios concretos. Cada servicio se
								explica de forma simple para que el cliente entienda tu propuesta.
							</p>
						</article>
						<article className="page-card">
							<h4>Quiénes somos</h4>
							<p>
								Cuenta tu historia, valores y experiencia. Esta sección construye
								confianza y humaniza tu negocio.
							</p>
						</article>
						<article className="page-card">
							<h4>Testimonios</h4>
							<p>
								Opiniones reales de clientes para demostrar resultados. El respaldo
								social aumenta la credibilidad de tu servicio.
							</p>
						</article>
						<article className="page-card">
							<h4>Contacto</h4>
							<p>
								Un formulario directo con tus canales de comunicación para que los
								clientes puedan cotizar de inmediato.
							</p>
						</article>
					</div>
				</section>

				<section className="section contact" id="contacto">
					<div className="section-header">
						<h2>Hablemos de tu proyecto</h2>
						<p>
							Envíame tu idea y te responderé con una propuesta clara, plazos y
							recomendaciones para tu web.
						</p>
					</div>
					<div className="contact-box">
						<div>
							<h4>Contacto directo</h4>
							<p>Correo: hola@webpropia.cl</p>
							<p>WhatsApp: +56 9 1234 5678</p>
							<p>Horario: Lunes a viernes, 09:00 - 18:00</p>
						</div>
						<form className="contact-form">
							<input type="text" placeholder="Nombre" />
							<input type="email" placeholder="Correo" />
							<textarea rows="4" placeholder="Cuéntame sobre tu proyecto" />
							<button className="btn" type="button">Enviar mensaje</button>
						</form>
					</div>
				</section>
			</main>

			<footer className="footer">
				<p>© 2026 Web Propia. Desarrollo web profesional en Chile.</p>
			</footer>
		</div>
	)
}

export default App
