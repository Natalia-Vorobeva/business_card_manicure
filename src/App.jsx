import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import {
	Clock4,
	Phone,
	Mail,
	MapPin,
	Clock,
	CheckCircle,
	Star,
	ChevronRight,
	Calendar,
	Sparkles,
	Shield,
	ArrowRight,
	ChevronLeft,
	ZoomIn,
	Award,
	TrendingUp,
	UserCheck,
	Package,
	ShieldCheck,
	Heart,
	Zap,
	Instagram,
	Facebook,
	MessageCircle,
	Crown,
	Gem,
	X,
	Menu,
	Scissors,
	Users,
	Sparkle,
	BadgeCheck,
	Flower,
	Camera,
	Image,
	Palette,
	Layers
} from 'lucide-react';



// Функция для плавного скролла
const scrollToSection = (e, sectionId) => {
	e.preventDefault();
	const element = document.getElementById(sectionId);
	if (element) {
		const headerOffset = 80;
		const elementPosition = element.getBoundingClientRect().top;
		const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

		window.scrollTo({
			top: offsetPosition,
			behavior: 'smooth'
		});
	}
};


// Данные услуг
const services = [
	{
		id: 1,
		title: "Классический маникюр",
		description: "Профессиональная обработка ногтей и кутикулы с покрытием гель-лаком",
		price: "от 1200 ₽",
		duration: "45-60 мин",
		popular: true,
		color: "from-amber-500 to-coral-500"
	},
	{
		id: 2,
		title: "Аппаратный маникюр",
		description: "Современная техника обработки ногтей с использованием аппарата",
		price: "от 1500 ₽",
		duration: "60-75 мин",
		popular: true,
		color: "from-amber-500 to-rose-500"
	},
	{
		id: 3,
		title: "Педикюр",
		description: "Комплексный уход за ногтями и кожей стоп с покрытием",
		price: "от 1800 ₽",
		duration: "60-90 мин",
		popular: true,
		color: "from-coral-500 to-rose-500"
	},
	{
		id: 4,
		title: "Наращивание ногтей",
		description: "Создание идеальной длины и формы с использованием геля",
		price: "от 2500 ₽",
		duration: "90-120 мин",
		color: "from-amber-600 to-coral-600"
	}
]

// Преимущества
const advantages = [
	{ text: "10+ лет профессионального опыта в маникюре", icon: <Award className="text-amber-500" /> },
	{ text: "Сертифицированный мастер международного уровня", icon: <ShieldCheck className="text-coral-500" /> },
	{ text: "Только качественные материалы премиум-класса", icon: <Heart className="text-rose-500" /> },
	{ text: "Индивидуальный подход к каждому клиенту", icon: <UserCheck className="text-amber-600" /> },
	{ text: "Стерильные условия и одноразовые инструменты", icon: <Shield className="text-emerald-500" /> },
	{ text: "Долговременный результат и уходовые рекомендации", icon: <Zap className="text-coral-600" /> }
]

const AnimatedForm = () => {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [submitSuccess, setSubmitSuccess] = useState(false);
	const { register, handleSubmit, formState: { errors }, reset } = useForm();

	const onSubmit = async (data) => {
		setIsSubmitting(true);
		setTimeout(() => {
			setIsSubmitting(false);
			setSubmitSuccess(true);
			reset();
			setTimeout(() => setSubmitSuccess(false), 5000);
		}, 1500);
	};

	return (
		<div className="relative rounded-3xl overflow-hidden">
			{/* Анимированный фон формы */}
			<div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-coral-500/5 to-rose-500/5">
				<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
				<div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-coral-500/20 to-transparent"></div>
			</div>

			<div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-amber-100">
				<h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Playfair_Display']">Онлайн-запись</h3>
				<p className="text-gray-600 mb-6 font-['Inter']">Заполните форму и я свяжусь с вами в течение 15 минут</p>

				{submitSuccess ? (
					<div className="text-center py-12">
						<div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full flex items-center justify-center animate-bounce">
							<CheckCircle size={40} className="text-white" />
						</div>
						<h4 className="text-2xl font-bold text-gray-900 mb-3 font-['Playfair_Display']">Заявка отправлена!</h4>
						<p className="text-gray-600 mb-8 font-['Inter']">Я свяжусь с вами в ближайшее время для подтверждения записи</p>
						<button
							onClick={() => setSubmitSuccess(false)}
							className="text-amber-600 hover:text-amber-700 font-medium underline font-['Inter']"
						>
							Отправить еще одну заявку
						</button>
					</div>
				) : (
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div>
								<label className="block text-gray-700 mb-2 font-medium font-['Inter']">Ваше имя *</label>
								<input
									type="text"
									className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all font-['Inter'] ${errors.name
										? 'border-rose-300 bg-rose-50 focus:ring-rose-500 focus:border-rose-500'
										: 'border-gray-300 focus:ring-amber-500 focus:border-amber-500'
										}`}
									placeholder="Имя"
									{...register("name", { required: "Введите ваше имя" })}
								/>
							</div>

							<div>
								<label className="block text-gray-700 mb-2 font-medium font-['Inter']">Телефон *</label>
								<input
									type="tel"
									className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:ring-2 transition-all font-['Inter'] ${errors.phone
										? 'border-rose-300 bg-rose-50 focus:ring-rose-500 focus:border-rose-500'
										: 'border-gray-300 focus:ring-amber-500 focus:border-amber-500'
										}`}
									placeholder="+7 (___) ___-__-__"
									{...register("phone", {
										required: "Введите телефон",
										pattern: {
											value: /^[+]?[7-8]?[0-9]{10}$/,
											message: "Введите корректный номер"
										}
									})}
								/>
							</div>
						</div>

						<div>
							<label className="block text-gray-700 mb-2 font-medium font-['Inter']">Услуга</label>
							<select
								className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all font-['Inter']"
								{...register("service")}
							>
								<option value="">Выберите услугу</option>
								{services.map(service => (
									<option key={service.id} value={service.title}>{service.title}</option>
								))}
							</select>
						</div>

						<div>
							<label className="block text-gray-700 mb-2 font-medium font-['Inter']">Сообщение</label>
							<textarea
								rows="4"
								className="w-full px-4 py-3.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all resize-none font-['Inter']"
								placeholder="Укажите удобные дату и время, желаемый дизайн ногтей или задайте вопрос..."
								{...register("message")}
							></textarea>
						</div>

						<button
							type="submit"
							disabled={isSubmitting}
							className="group relative w-full bg-gradient-to-r from-amber-500 to-coral-500 text-white py-4 rounded-xl font-medium text-lg hover:shadow-xl hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed font-['Inter']"
						>
							<div className="absolute inset-0 bg-gradient-to-r from-coral-500 to-amber-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
							<div className="relative z-10 flex items-center justify-center">
								{isSubmitting ? (
									<>
										<div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
										Отправка...
									</>
								) : (
									<>
										<Sparkles className="mr-3 group-hover:animate-pulse" />
										Отправить заявку
									</>
								)}
							</div>
						</button>
					</form>
				)}
			</div>
		</div>
	);
}
const Header = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [hoveredItem, setHoveredItem] = useState(null);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const handleNavClick = (e, item) => {
		const sectionMap = {
			'Услуги': 'services',
			'О мастере': 'about',
			'Контакты': 'contact'
		};

		if (sectionMap[item]) {
			scrollToSection(e, sectionMap[item]);
		}
		setIsMenuOpen(false);
	};

	const navItems = ['Услуги', 'О мастере', 'Контакты'];

	return (
		<header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
			? 'bg-white/95 backdrop-blur-xl shadow-2xl py-3'
			: 'bg-white/80 backdrop-blur-lg py-4'
			}`}>
			<div className="container mx-auto px-4 sm:px-6">
				<div className="flex justify-between items-center">
					{/* Логотип с анимацией */}
					<a
						href="#hero"
						onClick={(e) => scrollToSection(e, 'hero')}
						className="flex items-center space-x-3 group cursor-pointer no-underline flex-shrink-0 min-w-0"
					>
						<div className="relative flex-shrink-0">
							<div className="w-12 h-12 bg-gradient-to-br from-amber-500 via-coral-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:shadow-xl group-hover:shadow-amber-500/50 transition-all duration-300 group-hover:scale-105">
								<span className="text-white font-bold text-xl font-['Playfair_Display']">N</span>
							</div>
							<div className="absolute -inset-2 bg-gradient-to-r from-amber-500 to-coral-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
						</div>
						<div className="min-w-0">
							<h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-amber-600 to-coral-600 bg-clip-text text-transparent font-['Playfair_Display'] truncate">
								NailGlow
							</h1>
							<p className="text-xs text-gray-500 font-['Inter'] tracking-wider truncate">студия маникюра</p>
						</div>
					</a>

					{/* Навигация */}
					<nav className="hidden lg:flex items-center space-x-1 mx-4">
						{navItems.map((item, index) => (
							<a
								key={index}
								href={`#${item.toLowerCase().replace(' ', '')}`}
								onClick={(e) => handleNavClick(e, item)}
								className="relative px-3 py-2 rounded-xl text-gray-700 hover:text-amber-600 transition-colors duration-300 group font-['Inter'] font-medium tracking-wide whitespace-nowrap"
								onMouseEnter={() => setHoveredItem(index)}
								onMouseLeave={() => setHoveredItem(null)}
							>
								<span className="relative z-10">{item}</span>
								{hoveredItem === index && (
									<div className="absolute inset-0 bg-gradient-to-r from-amber-100 to-coral-100 rounded-xl -z-10 animate-pulse"></div>
								)}
								<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 group-hover:w-4 h-0.5 bg-gradient-to-r from-amber-500 to-coral-500 transition-all duration-300"></div>
							</a>
						))}
					</nav>

					{/* Кнопки */}
					<div className="flex items-center space-x-3">
						{/* Кнопка записи на больших экранах (lg и выше) */}
						<a
							href="#contact"
							onClick={(e) => scrollToSection(e, 'contact')}
							className="hidden min-[1024px]:flex items-center px-4 py-2.5 bg-gradient-to-r from-amber-500 to-coral-500 text-white rounded-xl font-medium hover:shadow-xl hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300 group font-['Inter'] whitespace-nowrap"
						>
							<Calendar size={18} className="mr-2 group-hover:animate-pulse flex-shrink-0" />
							<span>Записаться</span>
						</a>

						{/* Иконка записи на экранах с бургер-меню (до lg) */}
						<a
							href="#contact"
							onClick={(e) => scrollToSection(e, 'contact')}
							className="lg:hidden flex items-center justify-center w-10 h-10 bg-gradient-to-r from-amber-500 to-coral-500 text-white rounded-xl hover:shadow-lg transition-all flex-shrink-0"
							aria-label="Записаться"
						>
							<Calendar size={18} />
						</a>

						{/* Бургер-меню (до lg) */}
						<button
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-500 to-coral-500 text-white hover:shadow-lg transition-all flex-shrink-0"
							aria-label="Меню"
						>
							{isMenuOpen ? <X size={24} /> : <Menu size={24} />}
						</button>
					</div>
				</div>

				{/* Мобильное меню (до lg) */}
				<div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
					<div className="bg-white rounded-2xl shadow-2xl p-4 border border-amber-100">
						<div className="space-y-2">
							{navItems.map((item, index) => (
								<a
									key={index}
									href={`#${item.toLowerCase().replace(' ', '')}`}
									onClick={(e) => handleNavClick(e, item)}
									className="flex items-center justify-between p-3 rounded-xl hover:bg-gradient-to-r hover:from-amber-50 hover:to-coral-50 transition-all group font-['Inter']"
								>
									<span className="text-gray-700 group-hover:text-amber-600 font-medium">{item}</span>
									<ChevronRight size={16} className="text-gray-400 group-hover:text-amber-500 group-hover:translate-x-1 transition-transform" />
								</a>
							))}
							<a
								href="#contact"
								onClick={(e) => scrollToSection(e, 'contact')}
								className="flex items-center justify-center p-3 rounded-xl bg-gradient-to-r from-amber-500 to-coral-500 text-white font-medium mt-2 hover:shadow-lg transition-all font-['Inter']"
							>
								<Calendar size={18} className="mr-2" />
								Записаться сейчас
							</a>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}

const ServiceCard = ({ service }) => {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			className={`relative group overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2`}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Анимированный фон */}
			<div className={`absolute inset-0 bg-gradient-to-br ${service.color} transition-opacity duration-500 ${isHovered ? 'opacity-10' : 'opacity-5'
				}`}></div>

			{/* Индикатор популярности */}
			{service.popular && (
				<div className="absolute top-4 right-4">
					<div className="relative">
						<div className="bg-gradient-to-r from-amber-500 to-coral-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg font-['Inter']">
							Популярно
						</div>
						<div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-coral-500 rounded-full blur opacity-30 -z-10"></div>
					</div>
				</div>
			)}

			{/* Изображение услуги */}
			<div className="h-48 relative overflow-hidden">
				<div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-80`}></div>
				<div className="absolute inset-0 flex items-center justify-center">
					<div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
						<Scissors className="text-white" size={32} />
					</div>
				</div>
				<div className="absolute bottom-4 left-4">
					<div className="text-white text-sm font-medium px-3 py-1 bg-black/20 backdrop-blur-sm rounded-full font-['Inter']">
						{service.duration}
					</div>
				</div>
			</div>

			{/* Контент */}
			<div className="p-6 relative">
				<h3 className="text-xl font-bold text-gray-900 mb-2 font-['Playfair_Display']">{service.title}</h3>
				<p className="text-gray-600 mb-4 leading-relaxed font-['Inter']">{service.description}</p>

				<div className="flex items-center justify-between">
					<div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-coral-600 bg-clip-text text-transparent font-['Inter']">
						{service.price}
					</div>
					<a
						href="#contact"
						onClick={(e) => scrollToSection(e, 'contact')}
						className="group relative flex items-center text-amber-600 font-medium hover:text-amber-700 font-['Inter']"
					>
						<span className="mr-2">Записаться</span>
						<ArrowRight className="group-hover:translate-x-2 transition-transform" size={18} />
						<div className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-amber-500 to-coral-500 transition-all duration-300"></div>
					</a>
				</div>
			</div>
		</div>
	);
}




const PortfolioCarousel = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isPaused, setIsPaused] = useState(false);
	const [selectedImage, setSelectedImage] = useState(null);
	const carouselRef = useRef(null);

	// Пример фотографий работ (в реальном проекте заменить на реальные изображения)
	const portfolioImages = [
		'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1607770638817-718a6d8e6e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1607770638817-718a6d8e6e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1607770638817-718a6d8e6e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1607770638817-718a6d8e6e8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
		'https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
	];

	// Дублируем массив для бесконечной прокрутки
	const duplicatedImages = [...portfolioImages, ...portfolioImages, ...portfolioImages];

	// Автопрокрутка
	useEffect(() => {
		if (isPaused) return;

		const interval = setInterval(() => {
			setCurrentIndex((prevIndex) => {
				if (prevIndex >= portfolioImages.length * 2) {
					return portfolioImages.length;
				}
				return prevIndex + 1;
			});
		}, 3000);

		return () => clearInterval(interval);
	}, [isPaused, portfolioImages.length]);

	// Плавный переход при достижении конца
	useEffect(() => {
		if (currentIndex >= portfolioImages.length * 2) {
			const timer = setTimeout(() => {
				setCurrentIndex(portfolioImages.length);
			}, 300);
			return () => clearTimeout(timer);
		}
	}, [currentIndex, portfolioImages.length]);

	const nextSlide = () => {
		setCurrentIndex((prevIndex) => {
			if (prevIndex >= portfolioImages.length * 2) {
				return portfolioImages.length;
			}
			return prevIndex + 1;
		});
	};

	const prevSlide = () => {
		setCurrentIndex((prevIndex) => {
			if (prevIndex <= 0) {
				return portfolioImages.length;
			}
			return prevIndex - 1;
		});
	};

	const goToSlide = (index) => {
		setCurrentIndex(index + portfolioImages.length);
	};

	const calculateTransform = () => {
		const itemWidth = 100 / 3; // 3 элемента видно на десктопе
		return `translateX(-${currentIndex * itemWidth}%)`;
	};

	return (
		<section className="py-16 md:py-24 bg-gradient-to-b from-amber-50/30 to-coral-50/20">
			<div className="container mx-auto px-4 sm:px-6">
				{/* Заголовок */}
				<div className="text-center mb-12">
					<div className="inline-flex items-center bg-gradient-to-r from-amber-100 to-coral-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4 font-['Inter']">
						
						<Layers size={16} className="mr-2" />
						<span>Портфолио работ</span>
					</div>
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-['Playfair_Display']">
						Примеры моих работ
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto text-lg font-['Inter']">
						Более 5000 довольных клиентов и идеальных маникюров
					</p>
				</div>

				{/* Карусель */}
				<div
					className="relative max-w-6xl mx-auto"
					onMouseEnter={() => setIsPaused(true)}
					onMouseLeave={() => setIsPaused(false)}
				>
					{/* Кнопки навигации */}
					<button
						onClick={prevSlide}
						className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl border border-amber-200 flex items-center justify-center text-amber-600 hover:bg-white hover:scale-110 hover:shadow-2xl transition-all duration-300 group"
						aria-label="Предыдущий слайд"
					>
						<ChevronLeft className="w-5 h-5 md:w-6 md:h-6 group-hover:-translate-x-0.5 transition-transform" />
					</button>

					<button
						onClick={nextSlide}
						className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-xl border border-amber-200 flex items-center justify-center text-amber-600 hover:bg-white hover:scale-110 hover:shadow-2xl transition-all duration-300 group"
						aria-label="Следующий слайд"
					>
						<ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform" />
					</button>

					{/* Контейнер карусели */}
					<div className="overflow-hidden rounded-3xl">
						<div
							ref={carouselRef}
							className="flex transition-transform duration-500 ease-out"
							style={{ transform: calculateTransform() }}
						>
							{duplicatedImages.map((image, index) => (
								<div
									key={index}
									className="w-full sm:w-1/2 lg:w-1/3 flex-shrink-0 p-3"
								>
									<div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-100 to-coral-50 border border-amber-200 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
										{/* Декоративная рамка */}
										<div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-coral-400/0 to-rose-400/0 group-hover:from-amber-400/10 group-hover:via-coral-400/10 group-hover:to-rose-400/10 transition-all duration-500 rounded-2xl pointer-events-none"></div>

										{/* Изображение */}
										<div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-200 to-coral-200">
											<img
												src={image}
												alt={`Пример работы маникюра ${index + 1}`}
												className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
												loading="lazy"
											/>

											{/* Наложение для улучшения вида непрофессиональных фото */}
											<div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

											{/* Кнопка увеличения */}
											<button
												onClick={() => setSelectedImage(image)}
												className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-white hover:scale-110 shadow-lg"
												aria-label="Увеличить фото"
											>
												<ZoomIn className="w-4 h-4 text-amber-600" />
											</button>
										</div>

										{/* Подпись фото */}
										<div className="p-4 bg-gradient-to-b from-white to-amber-50/50">
											<div className="flex items-center justify-between mb-2">
												<span className="text-sm font-medium text-gray-800 font-['Inter']">
													Классический маникюр
												</span>
												<span className="text-xs text-amber-600 bg-amber-100 px-2 py-1 rounded-full font-medium">
													★ 4.9
												</span>
											</div>
											<p className="text-xs text-gray-600 font-['Inter'] line-clamp-2">
												Дизайн с градиентом и французским маникюром
											</p>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Индикаторы */}
					<div className="flex justify-center items-center mt-8 space-x-2">
						{portfolioImages.slice(0, 6).map((_, index) => (
							<button
								key={index}
								onClick={() => goToSlide(index)}
								className={`w-2 h-2 rounded-full transition-all duration-300 ${(currentIndex % portfolioImages.length) === index
									? 'w-8 bg-gradient-to-r from-amber-500 to-coral-500'
									: 'bg-amber-300 hover:bg-amber-400'
									}`}
								aria-label={`Перейти к слайду ${index + 1}`}
							/>
						))}
					</div>

					{/* Счетчик */}
					<div className="text-center mt-4">
						<div className="inline-flex items-center bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-amber-200 shadow-sm">
							<span className="text-amber-600 font-bold font-['Inter']">
								{((currentIndex % portfolioImages.length) + 1).toString().padStart(2, '0')}
							</span>
							<span className="mx-2 text-gray-400">/</span>
							<span className="text-gray-600 font-['Inter']">
								{portfolioImages.length.toString().padStart(2, '0')}
							</span>
						</div>
					</div>
				</div>

				{/* Описание */}
				<div className="mt-12 text-center max-w-3xl mx-auto">
					<p className="text-gray-600 text-lg font-['Inter']">
						Каждый маникюр — это уникальная работа, созданная с вниманием к деталям и индивидуальным пожеланиям клиента.
						Использую только качественные материалы и современные техники для долговечного результата.
					</p>
				</div>

				{/* Модальное окно для увеличенного фото */}
				{selectedImage && (
					<div
						className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
						onClick={() => setSelectedImage(null)}
					>
						<div className="relative max-w-4xl w-full max-h-[90vh]">
							<img
								src={selectedImage}
								alt="Увеличенное фото работы"
								className="w-full h-full object-contain rounded-2xl"
							/>
							<button
								onClick={() => setSelectedImage(null)}
								className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
								aria-label="Закрыть"
							>
								<span className="text-white text-xl">×</span>
							</button>
						</div>
					</div>
				)}
			</div>
		</section>
	);
};

const HeroSection = () => {
	return (
		<section id="hero" className="relative overflow-hidden pt-6 pb-12 md:pt-16 md:pb-32">
			{/* Абстрактные фоновые формы */}
			<div className="absolute top-10 -left-20 w-72 h-72 bg-gradient-to-br from-amber-200/30 to-rose-200/20 rounded-full blur-3xl -z-10 rotate-12 max-[355px]:-left-40 max-[355px]:w-48 max-[355px]:h-48"></div>
			<div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-tr from-coral-200/20 via-peach-200/15 to-transparent rounded-full -z-10 max-[355px]:-bottom-20 max-[355px]:-right-20 max-[355px]:w-80 max-[355px]:h-80"></div>

			{/* Плавающие декоративные элементы - скрываем на очень маленьких экранах */}
			<div className="absolute top-20 left-1/4 w-8 h-8 bg-gradient-to-r from-amber-400 to-coral-400 rounded-full animate-bounce shadow-lg shadow-amber-400/30 max-[355px]:hidden"></div>
			<div className="absolute bottom-40 right-1/3 w-6 h-6 bg-gradient-to-r from-coral-400 to-rose-400 rounded-full animate-pulse shadow-lg shadow-coral-400/30 max-[355px]:hidden"></div>

			<div className="container mx-auto px-3 sm:px-6 relative z-10">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-start">
					{/* Левая колонка - заголовок */}
					<div className="lg:col-span-2 lg:pt-20">
						<div className="inline-flex items-center bg-white/80 backdrop-blur-sm text-amber-700 px-3 py-2 rounded-full text-xs sm:text-sm font-medium mb-4 sm:mb-6 shadow-lg border border-amber-100 font-['Inter'] animate-gentle-float max-[355px]:px-2 max-[355px]:py-1.5">
							<Flower size={14} className="mr-1.5 sm:mr-2 animate-spin-slow" />
							<span className="truncate">Премиальный маникюр</span>
						</div>

						<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight font-['Playfair_Display'] relative">
							<div className="absolute -top-6 -left-6 text-6xl sm:text-8xl text-amber-100/50 -z-10 max-[355px]:-top-4 max-[355px]:-left-4 max-[355px]:text-5xl">"</div>
							Искусство идеального
							<span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-coral-500 to-rose-500">
								маникюра
							</span>
						</h1>
					</div>

					{/* Центральная колонка - изображение/аватар с наслоением */}
					<div className="relative lg:col-span-1 lg:row-span-2 lg:-mt-20 max-[355px]:mb-6">
						<div className="relative">
							{/* Основная карточка мастера */}

							<div className="relative group overflow-hidden rounded-3xl sm:rounded-[2.5rem] md:rounded-[3rem] p-0.5 bg-gradient-to-br from-amber-400 via-coral-400 to-rose-400 shadow-2xl shadow-amber-500/20 transform sm:rotate-1 hover:rotate-0 transition-all duration-700 hover:scale-[1.02] max-[355px]:rotate-0">
								{/* Анимированный градиентный бордер */}
								<div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-coral-400 to-rose-400 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl group-hover:blur-md"></div>

								<div className="relative bg-white/95 backdrop-blur-sm rounded-3xl sm:rounded-[2.4rem] md:rounded-[2.9rem] overflow-hidden shadow-lg">
									{/* Декоративная полоска сверху */}
									<div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 via-coral-400 to-rose-400 z-10"></div>

									<div className="h-56 sm:h-64 md:h-72 lg:h-80 bg-gradient-to-br from-amber-50/80 via-coral-50/60 to-rose-50/40 relative overflow-hidden">
										{/* Изящный узор на фоне */}
										<div className="absolute inset-0 opacity-5">
											<div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-gradient-to-r from-amber-200 to-coral-200"></div>
											<div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-gradient-to-r from-rose-200 to-coral-200"></div>
										</div>

										<div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center">
											<div className="relative mb-4 sm:mb-6">
												{/* Аватар с изящной градиентной рамкой */}
												<div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32">
													{/* Внешняя градиентная тень */}
													<div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 via-coral-400 to-rose-400 blur-sm opacity-60 group-hover:opacity-80 group-hover:blur-md transition-all duration-500"></div>

													{/* Градиентная рамка */}
													<div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-br from-amber-400 via-coral-400 to-rose-400">
														<div className="w-full h-full rounded-full overflow-hidden bg-white">
															<div className="w-full h-full bg-gradient-to-br from-amber-300 via-coral-300 to-rose-300 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
																<span className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-['Playfair_Display'] group-hover:scale-110 transition-transform duration-500">АС</span>
															</div>
														</div>
													</div>

													{/* Бейдж эксперта */}
													<div className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-emerald-400 to-green-400 rounded-full border-2 sm:border-3 border-white flex items-center justify-center shadow-lg shadow-emerald-500/30 group-hover:scale-110 group-hover:shadow-emerald-500/50 transition-all duration-300 z-20">
														<BadgeCheck className="text-white w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
													</div>

													{/* Декоративные элементы вокруг аватара */}
													<div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-gradient-to-r from-amber-300 to-amber-200 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
													<div className="absolute -bottom-2 -right-2 w-3 h-3 rounded-full bg-gradient-to-r from-coral-300 to-coral-200 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
													<div className="absolute -top-2 -right-2 w-2 h-2 rounded-full bg-gradient-to-r from-rose-300 to-rose-200 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
												</div>
											</div>

											<h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-0.5 sm:mb-1 font-['Playfair_Display'] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-amber-600 group-hover:to-coral-600 transition-all duration-300">
												Анна Смирнова
											</h3>
											<p className="text-sm sm:text-base text-gray-600 font-['Inter'] max-[355px]:text-xs group-hover:text-gray-700 transition-colors duration-300">
												Ведущий мастер-эксперт
											</p>
										</div>
									</div>

									<div className="p-4 sm:p-5 md:p-6 bg-gradient-to-b from-white to-amber-50/30">
										<div className="grid grid-cols-2 gap-2 sm:gap-3">
											<div className="group/item relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-r from-amber-100 to-coral-100 hover:from-amber-200 hover:to-coral-200 transition-all duration-300">
												<div className="flex items-center bg-white/90 backdrop-blur-sm rounded-xl p-2 sm:p-3">
													<div className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3 rounded-full bg-gradient-to-r from-emerald-100 to-green-100 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300">
														<BadgeCheck className="text-emerald-500 w-3 h-3 sm:w-3.5 sm:h-3.5" />
													</div>
													<span className="font-medium text-gray-800 text-xs sm:text-sm font-['Inter'] truncate group-hover/item:text-emerald-700 transition-colors duration-300">
														12 сертификатов
													</span>
												</div>
											</div>

											<div className="group/item relative rounded-xl overflow-hidden p-0.5 bg-gradient-to-r from-coral-100 to-rose-100 hover:from-coral-200 hover:to-rose-200 transition-all duration-300">
												<div className="flex items-center bg-white/90 backdrop-blur-sm rounded-xl p-2 sm:p-3">
													<div className="w-6 h-6 sm:w-7 sm:h-7 mr-2 sm:mr-3 rounded-full bg-gradient-to-r from-amber-100 to-yellow-100 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform duration-300">
														<Users className="text-amber-500 w-3 h-3 sm:w-3.5 sm:h-3.5" />
													</div>
													<span className="font-medium text-gray-800 text-xs sm:text-sm font-['Inter'] truncate group-hover/item:text-amber-700 transition-colors duration-300">
														10+ лет опыта
													</span>
												</div>
											</div>
										</div>

										{/* Декоративная полоска снизу */}
										<div className="mt-4 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent"></div>

										{/* Легкий акцентный текст */}
										<div className="mt-3 text-center">
											<div className="inline-flex items-center px-3 py-1 rounded-full bg-gradient-to-r from-amber-50 to-coral-50 border border-amber-100">
												<Sparkle className="w-3 h-3 text-amber-500 mr-1" />
												<span className="text-xs text-gray-600 font-['Inter']">Мастер премиум-класса</span>
											</div>
										</div>
									</div>
								</div>

								{/* Анимированные уголки */}
								<div className="absolute -top-1 -left-1 w-6 h-6 rounded-tl-3xl border-t-2 border-l-2 border-amber-300/50 group-hover:border-amber-400 transition-colors duration-300"></div>
								<div className="absolute -top-1 -right-1 w-6 h-6 rounded-tr-3xl border-t-2 border-r-2 border-coral-300/50 group-hover:border-coral-400 transition-colors duration-300"></div>
								<div className="absolute -bottom-1 -left-1 w-6 h-6 rounded-bl-3xl border-b-2 border-l-2 border-amber-300/50 group-hover:border-amber-400 transition-colors duration-300"></div>
								<div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-br-3xl border-b-2 border-r-2 border-rose-300/50 group-hover:border-rose-400 transition-colors duration-300"></div>
							</div>



							{/* <div className="bg-gradient-to-br from-amber-500 via-coral-500 to-rose-500 rounded-2xl sm:rounded-[2rem] md:rounded-[2.5rem] p-1 sm:p-1.5 md:p-2 shadow-xl sm:shadow-2xl shadow-amber-500/30 transform sm:rotate-3 hover:rotate-0 transition-transform duration-500 max-[355px]:rotate-0">
								<div className="bg-white rounded-2xl sm:rounded-[1.8rem] md:rounded-[2rem] overflow-hidden shadow-lg sm:shadow-xl">
									<div className="h-56 sm:h-64 md:h-72 lg:h-80 bg-gradient-to-br from-amber-100 to-rose-100 relative overflow-hidden">
										<div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 text-center">
											<div className="relative mb-4 sm:mb-6">
												<div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden border-4 sm:border-6 md:border-8 border-white shadow-lg sm:shadow-xl md:shadow-2xl">
													<div className="w-full h-full bg-gradient-to-br from-amber-400 via-coral-400 to-rose-400 flex items-center justify-center">
														<span className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-['Playfair_Display']">АС</span>
													</div>
												</div>
												<div className="absolute -bottom-2 -right-2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-br from-emerald-400 to-green-400 rounded-full border-2 sm:border-3 md:border-4 border-white flex items-center justify-center shadow-md sm:shadow-lg">
													<BadgeCheck className="text-white w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
												</div>
											</div>
											<h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-0.5 sm:mb-1 font-['Playfair_Display']">Анна Смирнова</h3>
											<p className="text-sm sm:text-base text-gray-600 font-['Inter'] max-[355px]:text-xs">Ведущий мастер-эксперт</p>
										</div>
									</div>
									<div className="p-3 sm:p-4 md:p-6">
										<div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
											<div className="flex items-center bg-amber-50 rounded-lg p-2 sm:p-3">
												<BadgeCheck className="text-emerald-500 mr-1.5 sm:mr-2 w-3 h-3 sm:w-4 sm:h-4" />
												<span className="font-medium font-['Inter'] truncate">12 сертификатов</span>
											</div>
											<div className="flex items-center bg-coral-50 rounded-lg p-2 sm:p-3">
												<Users className="text-emerald-500 mr-1.5 sm:mr-2 w-3 h-3 sm:w-4 sm:h-4" />
												<span className="font-medium font-['Inter'] truncate">10+ лет опыта</span>
											</div>
										</div>
									</div>
								</div>
							</div> */}

							{/* Всплывающая карточка отзыва - скрываем на очень маленьких экранах */}
							<div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 shadow-lg sm:shadow-xl md:shadow-2xl shadow-amber-500/20 border border-amber-100 max-w-[150px] sm:max-w-[180px] md:max-w-xs transform -rotate-3 sm:-rotate-6 hover:-rotate-3 transition-transform duration-300 z-20 hidden sm:block">
								<div className="flex items-start mb-1 sm:mb-2">
									<div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-r from-amber-400 to-yellow-400 flex items-center justify-center text-white text-xs sm:text-sm md:text-base font-bold mr-2 sm:mr-3 flex-shrink-0">
										★
									</div>
									<div className="min-w-0">
										<div className="font-bold text-gray-900 text-xs sm:text-sm md:text-base font-['Inter'] truncate">Марина К.</div>
										<div className="text-[10px] sm:text-xs text-gray-500 truncate">клиент 3 года</div>
									</div>
								</div>
								<p className="text-[10px] sm:text-xs md:text-sm text-gray-600 italic line-clamp-2 sm:line-clamp-3">"Лучший мастер! Ногти идеальной формы и держится очень долго..."</p>
							</div>

							{/* Декоративный элемент */}
							<div className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 bg-gradient-to-br from-amber-300/40 to-coral-300/30 rounded-full -z-10 blur-xl max-[355px]:hidden"></div>
						</div>
					</div>

					{/* Правая колонка - описание и кнопки */}
					<div className="lg:col-span-2 lg:pt-8">
						<div className="relative">
							<div className="absolute -left-8 top-0 w-1 h-full bg-gradient-to-b from-amber-300 via-coral-300 to-transparent hidden lg:block"></div>

							<p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 md:mb-10 max-w-2xl leading-relaxed font-['Inter'] pl-0 lg:pl-8 relative max-[355px]:text-sm max-[355px]:leading-snug">
								<span className="absolute -left-2 top-0 text-2xl sm:text-3xl text-amber-300 hidden lg:block">›</span>
								Профессиональный маникюр с авторской методикой, сочетающий в себе современные технологии и индивидуальный подход к каждому клиенту.
							</p>

							<div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12 pl-0 lg:pl-8">
								<div className="flex-1">
									<a
										href="#contact"
										onClick={(e) => scrollToSection(e, 'contact')}
										className="group relative bg-gradient-to-r from-amber-500 to-coral-500 text-white px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl font-medium hover:shadow-xl sm:hover:shadow-2xl hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 text-sm sm:text-base md:text-lg shadow-lg sm:shadow-xl shadow-amber-500/30 inline-flex items-center justify-center overflow-hidden font-['Inter'] w-full"
									>
										<div className="absolute inset-0 bg-gradient-to-r from-coral-500 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
										<div className="relative z-10 flex items-center">
											<Calendar className="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
											<span className="truncate">Записаться онлайн</span>
										</div>
										<div className="absolute -right-4 sm:-right-6 top-1/2 transform -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white/20 rounded-full blur-sm group-hover:scale-125 sm:group-hover:scale-150 transition-transform duration-500"></div>
									</a>
								</div>

								<div className="flex-1">
									<a
										href="#services"
										onClick={(e) => scrollToSection(e, 'services')}
										className="group relative bg-white/90 backdrop-blur-sm text-amber-600 px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl font-medium hover:shadow-lg sm:hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm sm:text-base md:text-lg shadow-md sm:shadow-lg border border-amber-100 hover:border-amber-200 inline-flex items-center justify-center overflow-hidden font-['Inter'] w-full"
									>
										<div className="absolute inset-0 bg-gradient-to-r from-amber-50 to-coral-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
										<div className="relative z-10 flex items-center">
											<Sparkle className="mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5" />
											<span className="truncate">Все услуги</span>
											<ChevronRight className="ml-2 sm:ml-3 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 sm:group-hover:translate-x-2 transition-transform" />
										</div>
									</a>
								</div>
							</div>

							{/* Преимущества в виде значков */}
							<div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4 pl-0 lg:pl-8">
								<div className="text-center p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm shadow-xs sm:shadow-sm border border-amber-100 hover:shadow-sm sm:hover:shadow-md hover:scale-105 transition-all duration-300">
									<div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-amber-100 to-coral-100 rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
										<Shield className="text-amber-600 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
									</div>
									<div className="text-gray-700 text-xs sm:text-sm font-medium font-['Inter'] truncate">Гипоаллергенно</div>
								</div>

								<div className="text-center p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm shadow-xs sm:shadow-sm border border-amber-100 hover:shadow-sm sm:hover:shadow-md hover:scale-105 transition-all duration-300">
									<div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-amber-100 to-coral-100 rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
										<Clock4 className="text-amber-600 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
									</div>
									<div className="text-gray-700 text-xs sm:text-sm font-medium font-['Inter'] truncate">Долгий результат</div>
								</div>

								<div className="text-center p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm shadow-xs sm:shadow-sm border border-amber-100 hover:shadow-sm sm:hover:shadow-md hover:scale-105 transition-all duration-300">
									<div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-amber-100 to-coral-100 rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
										<Zap className="text-amber-600 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
									</div>
									<div className="text-gray-700 text-xs sm:text-sm font-medium font-['Inter'] truncate">Без боли</div>
								</div>

								<div className="text-center p-2 sm:p-3 md:p-4 rounded-xl sm:rounded-2xl bg-white/80 backdrop-blur-sm shadow-xs sm:shadow-sm border border-amber-100 hover:shadow-sm sm:hover:shadow-md hover:scale-105 transition-all duration-300">
									<div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-gradient-to-r from-amber-100 to-coral-100 rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2">
										<Users className="text-amber-600 w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
									</div>
									<div className="text-gray-700 text-xs sm:text-sm font-medium font-['Inter'] truncate">10+ лет опыта</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Анимированная полоска внизу */}
			<div className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-amber-300/50 to-transparent"></div>
		</section>
	);
}
const AboutSection = () => {
	const [activeTab, setActiveTab] = useState('about');

	return (
		<section id="about" className="container mx-auto px-4 py-16">
			<div className="text-center mb-12">
				<div className="inline-flex items-center bg-gradient-to-r from-amber-100 to-coral-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4 font-['Inter']">
					<UserCheck size={16} className="mr-2" />
					<span>О мастере</span>
				</div>
				<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-['Playfair_Display']">
					Мастер с душой
				</h2>
				<p className="text-gray-600 max-w-2xl mx-auto text-lg font-['Inter']">
					Профессионал, который превращает каждый маникюр в произведение искусства
				</p>
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
				{/* Левая колонка - фото и основные данные */}
				<div className="lg:col-span-1">
					<div className="sticky top-24">
						<div className="bg-gradient-to-br from-amber-500 to-coral-500 rounded-3xl p-1 shadow-xl">
							<div className="bg-white rounded-2xl p-8 text-center">
								<div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-xl mb-6">
									<div className="w-full h-full bg-gradient-to-br from-amber-400 to-coral-400 flex items-center justify-center">
										<span className="text-white text-4xl font-bold font-['Playfair_Display']">АС</span>
									</div>
								</div>

								<h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Playfair_Display']">Анна Смирнова</h3>
								<div className="text-amber-600 font-medium mb-4 font-['Inter']">Ведущий мастер-эксперт по маникюру</div>

								<div className="flex items-center justify-center mb-6">
									{[...Array(5)].map((_, i) => (
										<Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
									))}
									<span className="ml-2 font-bold text-gray-700 font-['Inter']">4.9</span>
								</div>

								<div className="space-y-4 mb-8">
									<div className="flex items-center justify-center text-gray-600 font-['Inter']">
										<Calendar size={18} className="mr-2 text-amber-500" />
										<span>В индустрии с 2012 года</span>
									</div>
									<div className="flex items-center justify-center text-gray-600 font-['Inter']">
										<Award size={18} className="mr-2 text-amber-500" />
										<span>12+ сертификатов</span>
									</div>
									<div className="flex items-center justify-center text-gray-600 font-['Inter']">
										<Users size={18} className="mr-2 text-amber-500" />
										<span>5000+ процедур</span>
									</div>
								</div>

								<a
									href="#contact"
									onClick={(e) => scrollToSection(e, 'contact')}
									className="inline-flex items-center justify-center w-full bg-gradient-to-r from-amber-500 to-coral-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 font-['Inter']"
								>
									<MessageCircle size={18} className="mr-2" />
									Задать вопрос мастеру
								</a>
							</div>
						</div>
					</div>
				</div>

				{/* Правая колонка - контент */}
				<div className="lg:col-span-2">
					<div className="bg-white rounded-3xl shadow-xl p-8 border border-amber-100">
						{/* Табы */}
						<div className="flex space-x-4 mb-8 border-b border-gray-200">
							<button
								onClick={() => setActiveTab('about')}
								className={`pb-3 px-1 font-medium transition-colors relative font-['Inter'] ${activeTab === 'about'
									? 'text-amber-600'
									: 'text-gray-500 hover:text-gray-700'
									}`}
							>
								Обо мне
								{activeTab === 'about' && (
									<div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-coral-500"></div>
								)}
							</button>
							<button
								onClick={() => setActiveTab('philosophy')}
								className={`pb-3 px-1 font-medium transition-colors relative font-['Inter'] ${activeTab === 'philosophy'
									? 'text-amber-600'
									: 'text-gray-500 hover:text-gray-700'
									}`}
							>
								Философия работы
								{activeTab === 'philosophy' && (
									<div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-coral-500"></div>
								)}
							</button>
						</div>

						{/* Контент табов */}
						<div className="space-y-6">
							{activeTab === 'about' && (
								<>
									<p className="text-gray-700 text-lg leading-relaxed font-['Inter']">
										Меня зовут Анна, и я профессиональный мастер маникюра с более чем 10-летним опытом.
										Моя история в индустрии красоты началась в 2012 году, и за это время я создала тысячи
										идеальных маникюров для своих клиентов.
									</p>
									<p className="text-gray-700 text-lg leading-relaxed font-['Inter']">
										Я постоянно совершенствую свои навыки, регулярно посещаю международные мастер-классы
										и семинары ведущих мастеров индустрии. В своей работе использую только сертифицированные
										материалы премиум-класса от лучших мировых брендов.
									</p>
									<p className="text-gray-700 text-lg leading-relaxed font-['Inter']">
										Для меня важна не просто техническая сторона процедуры, а создание эстетики и комфорт
										каждого клиента. Я внимательно отношусь к индивидуальным особенностям ногтей и всегда
										нахожу оптимальное решение для достижения идеального результата.
									</p>
								</>
							)}

							{activeTab === 'philosophy' && (
								<>
									<p className="text-gray-700 text-lg leading-relaxed font-['Inter']">
										Моя философия работы основана на трёх ключевых принципах: безопасность, эстетика и долговечность.
										Я верю, что качественный маникюр должен не только радовать глаз, но и быть безопасным для здоровья ногтей.
									</p>
									<div className="space-y-4 mt-6">
										<div className="flex items-start">
											<div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mr-4 flex-shrink-0">
												<Shield className="text-amber-600" size={20} />
											</div>
											<div>
												<h4 className="font-bold text-gray-900 mb-1 font-['Inter']">Безопасность прежде всего</h4>
												<p className="text-gray-600 font-['Inter']">Строгое соблюдение стерильности и использование только безопасных материалов</p>
											</div>
										</div>
										<div className="flex items-start">
											<div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mr-4 flex-shrink-0">
												<Heart className="text-coral-600" size={20} />
											</div>
											<div>
												<h4 className="font-bold text-gray-900 mb-1 font-['Inter']">Индивидуальный подход</h4>
												<p className="text-gray-600 font-['Inter']">Каждый клиент уникален, и я создаю дизайн, идеально подходящий именно вам</p>
											</div>
										</div>
										<div className="flex items-start">
											<div className="w-10 h-10 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mr-4 flex-shrink-0">
												<Sparkle className="text-rose-600" size={20} />
											</div>
											<div>
												<h4 className="font-bold text-gray-900 mb-1 font-['Inter']">Совершенство в деталях</h4>
												<p className="text-gray-600 font-['Inter']">Внимание к каждой детали для создания безупречного маникюра</p>
											</div>
										</div>
									</div>
								</>
							)}
						</div>

						{/* Карточки преимуществ */}
						<div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
							{advantages.map((advantage, index) => (
								<div key={index} className="flex items-start p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-coral-50 border border-amber-100">
									<div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mr-4 shadow-sm">
										{advantage.icon}
									</div>
									<p className="text-gray-800 font-medium pt-2 font-['Inter']">{advantage.text}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

const Footer = () => {
	return (
		<footer className="bg-gradient-to-br from-gray-50 to-amber-50/30 pt-12 pb-8 border-t border-gray-200">
			<div className="container mx-auto px-4">
				<div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
					<div>
						<div className="flex items-center space-x-3 mb-4">
							<div className="w-12 h-12 bg-gradient-to-r from-amber-500 to-coral-500 rounded-2xl flex items-center justify-center shadow-lg">
								<span className="text-white font-bold text-xl font-['Playfair_Display']">N</span>
							</div>
							<div>
								<span className="text-2xl font-bold font-['Playfair_Display'] bg-gradient-to-r from-amber-600 to-coral-600 bg-clip-text text-transparent">
									NailGlow
								</span>
								<p className="text-gray-500 text-sm font-['Inter']">студия маникюра</p>
							</div>
						</div>
						<p className="text-gray-600 max-w-md text-sm font-['Inter']">
							Профессиональный маникюр и уход за ногтями. Авторские методики,
							премиальные материалы и индивидуальный подход к каждому клиенту.
						</p>
					</div>

					<div className="text-right">
						<div className="mb-4">
							<a href="tel:+79161234567" className="text-xl font-bold text-gray-800 hover:text-amber-600 transition-colors font-['Inter']">
								+7 (916) 123-45-67
							</a>
						</div>
						<div className="text-gray-600 mb-2 font-['Inter']">Москва, ул. Тверская, д. 10</div>
						<div className="text-gray-600 font-['Inter']">Ежедневно 10:00 - 20:00</div>

						<div className="flex justify-end space-x-4 mt-4">
							<a href="#" className="w-10 h-10 rounded-xl bg-white border border-gray-300 flex items-center justify-center hover:border-amber-300 hover:bg-amber-50 transition-colors group">
								<Instagram size={20} className="text-gray-600 group-hover:text-amber-600" />
							</a>
							<a href="#" className="w-10 h-10 rounded-xl bg-white border border-gray-300 flex items-center justify-center hover:border-blue-300 hover:bg-blue-50 transition-colors group">
								<Facebook size={20} className="text-gray-600 group-hover:text-blue-600" />
							</a>
						</div>
					</div>
				</div>

				<div className="border-t border-gray-300/50 pt-8 text-center text-gray-500 text-sm">
					<p className="font-['Inter']">© {new Date().getFullYear()} NailGlow. Все права защищены.</p>
				</div>
			</div>
		</footer>
	);
}

// Основной компонент App
function App() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-amber-50/30 via-white to-coral-50/30">
			<style>
				{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
          
          html {
            scroll-behavior: smooth;
          }
          
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
          }
          
          .animate-pulse-slow {
            animation: pulse 3s ease-in-out infinite;
          }
        `}
			</style>

			<Header />
			<HeroSection />
			<PortfolioCarousel />
			<section id="services" className="container mx-auto px-4 py-16">
				<div className="text-center mb-12">
					<div className="inline-flex items-center bg-gradient-to-r from-amber-100 to-coral-100 text-amber-700 px-4 py-2 rounded-full text-sm font-medium mb-4 font-['Inter']">
						<Scissors size={16} className="mr-2" />
						<span>Наши услуги</span>
					</div>
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-['Playfair_Display']">
						Полный спектр услуг
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto text-lg font-['Inter']">
						Профессиональный маникюр и уход с использованием лучших материалов и авторских техник
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
					{services.map((service) => (
						<ServiceCard key={service.id} service={service} />
					))}
				</div>

				<div className="text-center mt-12">
					<a
						href="#contact"
						onClick={(e) => scrollToSection(e, 'contact')}
						className="inline-flex items-center bg-gradient-to-r from-amber-500 to-coral-500 text-white px-8 py-4 rounded-xl font-medium hover:shadow-2xl hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300 text-lg font-['Inter']"
					>
						<MessageCircle className="mr-3" />
						Бесплатная консультация
					</a>
				</div>
			</section>

			<AboutSection />

			<section id="contact" className="container mx-auto px-4 py-16">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-['Playfair_Display']">
						Контакты и запись
					</h2>
					<p className="text-gray-600 max-w-2xl mx-auto text-lg font-['Inter']">
						Свяжитесь со мной любым удобным способом
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
					{/* Контактная информация */}
					<div className="space-y-8">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-amber-100">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mb-4">
									<Phone className="text-amber-600" size={24} />
								</div>
								<div className="text-gray-600 text-sm mb-1 font-['Inter']">Телефон</div>
								<a href="tel:+79161234567" className="text-xl font-bold text-gray-900 hover:text-amber-600 transition-colors font-['Inter']">
									+7 (916) 123-45-67
								</a>
							</div>

							<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-amber-100">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mb-4">
									<Mail className="text-amber-600" size={24} />
								</div>
								<div className="text-gray-600 text-sm mb-1 font-['Inter']">Email</div>
								<a href="mailto:anna@nailglow.ru" className="text-xl font-bold text-gray-900 hover:text-amber-600 transition-colors font-['Inter']">
									anna@nailglow.ru
								</a>
							</div>

							<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-amber-100">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mb-4">
									<MapPin className="text-amber-600" size={24} />
								</div>
								<div className="text-gray-600 text-sm mb-1 font-['Inter']">Адрес студии</div>
								<div className="text-lg font-bold text-gray-900 font-['Inter']">Москва, ул. Тверская, д. 10</div>
								<div className="text-gray-600 text-sm font-['Inter']">(5 минут от м. Тверская)</div>
							</div>

							<div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-amber-100">
								<div className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-100 to-coral-100 flex items-center justify-center mb-4">
									<Clock className="text-amber-600" size={24} />
								</div>
								<div className="text-gray-600 text-sm mb-1 font-['Inter']">График работы</div>
								<div className="text-lg font-bold text-gray-900 font-['Inter']">Пн-Пт: 10:00 - 20:00</div>
								<div className="text-lg font-bold text-gray-900 font-['Inter']">Сб-Вс: 11:00 - 18:00</div>
							</div>
						</div>

						{/* Социальные сети */}
						<div className="bg-white rounded-2xl p-6 shadow-lg border border-amber-100">
							<h3 className="font-bold text-gray-900 text-lg mb-4 font-['Inter']">Социальные сети</h3>
							<div className="flex space-x-4">
								<a href="#" className="w-12 h-12 rounded-xl bg-gradient-to-r from-amber-500 to-coral-500 flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300 group">
									<Instagram className="text-white group-hover:scale-110 transition-transform" size={24} />
								</a>
								<a href="#" className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center hover:shadow-lg hover:scale-110 transition-all duration-300 group">
									<Facebook className="text-white group-hover:scale-110 transition-transform" size={24} />
								</a>
							</div>
						</div>
					</div>

					{/* Форма */}
					<AnimatedForm />
				</div>
			</section>

			<Footer />
		</div>
	);
}

export default App