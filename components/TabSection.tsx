'use client';

import { useState } from 'react';
import Button from './ui/Button';

const TabSection = () => {
	const [activeTab, setActiveTab] = useState('Organize Application');

	return (
		<section className="border-t border-willow-green-700/10 py-16 ">
			<div className="container mx-auto px-4">
				<div className="mx-auto max-w-6xl">
					{/* Tabs */}
					<div className="flex items-center justify-center gap-2 mb-4">
						<Button className={`cursor-pointer ${activeTab === 'Organize Application' ? 'bg-willow-green-100 text-black border-willow-green-200/50' : ''} ` } onClick={()=> setActiveTab('Organize Application')} >
							Organize Application
						</Button>
						<Button className={`cursor-pointer ${activeTab === 'Get Hired' ? 'bg-willow-green-100 text-black border-willow-green-200/50' : ''}`} onClick={()=> setActiveTab('Get Hired')} >
							Get Hired
						</Button>
						<Button className={`cursor-pointer ${activeTab === 'Manage Boards' ? 'bg-willow-green-100 text-black border-willow-green-200/50' : ''}`} onClick={()=> setActiveTab('Manage Boards')} >
							Manage Boards
						</Button>
					</div>
					{/* Content */}
					<div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg border border-gray-400 shadow-xl p-2">
						{activeTab === 'Organize Application' && (
							<div className="text-black h-[60vh] border">
								Organize Application
							</div>
						)}
						{activeTab === 'Get Hired' && (
							<div className="text-black h-[60vh] border">Get Hired</div>
						)}
						{activeTab === 'Manage Boards' && (
							<div className="text-black h-[60vh] border">Manage Boards</div>
						)}
					</div>
				</div>
			</div>
		</section>
	);
};

export default TabSection;
