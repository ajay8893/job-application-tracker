export default function Loading() {
	return (
		<div className="min-h-screen bg-white p-6">
			<div className="container mx-auto">
				<div className="h-10 w-48 bg-gray-200 animate-pulse rounded mb-4" />
				<div className="grid grid-cols-3 gap-4">
					<div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
					<div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
					<div className="h-64 bg-gray-100 animate-pulse rounded-lg" />
				</div>
			</div>
		</div>
	);
}
