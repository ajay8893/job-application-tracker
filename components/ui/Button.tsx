import { cn } from '@/lib/utils';

interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
	disabled?: boolean;
	type?: 'button' | 'submit' | 'reset';
	className?: string;
}

const Button: React.FC<ButtonProps> = ({
	children,
	onClick,
	disabled = false,
	type = 'button',
	className = '',
}) => {
	return (
		<button
			onClick={onClick}
			disabled={disabled}
			type={type}
			className={cn(
				`flex items-center justify-center rounded-xl p-2 bg-willow-green-600 border-2 border-willow-green-200/50 text-white font-medium px-4 cursor-pointer ${className}`,
			)}
		>
			{children}
		</button>
	);
};

export default Button;
