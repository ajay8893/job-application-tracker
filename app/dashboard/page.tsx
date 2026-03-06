import KanbanBoard from '@/components/KanbanBoard';
import { getBoard } from '@/lib/getBoard';
import { getCurrentUser } from '@/lib/getCurrentUser';

const Dashboard = async () => {
	const user = await getCurrentUser();

	const board = await getBoard(user.id, user.name)

	// console.log(board);

	return (
		<div className="min-h-screen bg-white">
			<div className="container mx-auto p-6">
				<div className="mb-6">
					<h1 className="text-3xl font-bold text-willow-green-800">
						{board.name}
					</h1>
					<p className="text-black/60">Track your job Application</p>
				</div>
				<KanbanBoard board={board} userId={user.id} />
			</div>
		</div>
	);
};

export default Dashboard;
