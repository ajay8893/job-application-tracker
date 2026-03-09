import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
// import TabSection from '@/components/TabSection';

const Home = () => {
	return (
		<div className="flex min-h-screen flex-col bg-willow-green-200">
			<main className="flex-1">
				{/* hero section */}
				<Hero />
				{/* Tab section */}
				{/* <TabSection /> */}
				{/* Features Section */}
				<Features />
				<Footer />
			</main>
		</div>
	);
};

export default Home;
