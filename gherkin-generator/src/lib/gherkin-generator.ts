export interface GherkinStory {
	feature: string;
	scenario: string;
	given: string[];
	when: string[];
	then: string[];
}

export interface ParsedInput {
	action: string;
	actor: string;
	goal: string;
	context?: string;
	constraints?: string[];
}

export class GherkinGenerator {
	private static readonly STORY_TEMPLATES = {
		login: {
			feature: 'User Authentication',
			given: ['I am on the login page', 'I have valid credentials'],
			when: ['I enter my username and password', 'I click the login button'],
			then: ['I should be redirected to the dashboard', 'I should see a welcome message']
		},
		purchase: {
			feature: 'Online Shopping',
			given: ['I am a logged-in customer', 'I have items in my cart'],
			when: ['I proceed to checkout', 'I complete the payment process'],
			then: ['I should receive an order confirmation', 'I should get an email receipt']
		},
		search: {
			feature: 'Content Search',
			given: ['I am on the main page', 'The search functionality is available'],
			when: ['I enter search terms', 'I click the search button'],
			then: ['I should see relevant results', 'Results should be sorted by relevance']
		}
	};

	private static readonly ACTION_KEYWORDS = {
		login: ['login', 'sign in', 'authenticate', 'log in'],
		purchase: ['buy', 'purchase', 'order', 'checkout', 'pay'],
		search: ['search', 'find', 'look for', 'discover'],
		create: ['create', 'add', 'new', 'make', 'generate'],
		update: ['update', 'edit', 'modify', 'change'],
		delete: ['delete', 'remove', 'cancel']
	};

	public static parseNaturalLanguage(input: string): ParsedInput {
		const lowercaseInput = input.toLowerCase();
		const words = lowercaseInput.split(/\s+/);
		
		// Extract action
		let action = 'interact';
		for (const [actionType, keywords] of Object.entries(this.ACTION_KEYWORDS)) {
			if (keywords.some(keyword => lowercaseInput.includes(keyword))) {
				action = actionType;
				break;
			}
		}

		// Extract actor (user, customer, admin, etc.)
		const actors = ['user', 'customer', 'admin', 'visitor', 'guest', 'member'];
		let actor = 'user';
		for (const actorType of actors) {
			if (lowercaseInput.includes(actorType)) {
				actor = actorType;
				break;
			}
		}

		// Extract goal - everything after "want to", "need to", "should be able to"
		const goalPatterns = [
			/(?:want to|need to|should be able to|can)\s+(.+)/,
			/(?:so that|in order to)\s+(.+)/
		];
		
		let goal = '';
		for (const pattern of goalPatterns) {
			const match = lowercaseInput.match(pattern);
			if (match) {
				goal = match[1].trim();
				break;
			}
		}

		if (!goal) {
			goal = input.trim();
		}

		// Extract context
		const contextMatch = lowercaseInput.match(/(?:as a|being a)\s+([^,]+)/);
		const context = contextMatch ? contextMatch[1].trim() : undefined;

		return {
			action,
			actor,
			goal,
			context
		};
	}

	public static generateGherkinStory(input: string): GherkinStory {
		const parsed = this.parseNaturalLanguage(input);
		const template = this.STORY_TEMPLATES[parsed.action as keyof typeof this.STORY_TEMPLATES];
		
		// Generate feature name
		const feature = this.generateFeatureName(parsed);
		
		// Generate scenario name
		const scenario = this.generateScenarioName(parsed);
		
		// Generate steps based on template or custom logic
		let given: string[], when: string[], then: string[];
		
		if (template) {
			given = [...template.given];
			when = [...template.when];
			then = [...template.then];
		} else {
			given = this.generateGivenSteps(parsed);
			when = this.generateWhenSteps(parsed);
			then = this.generateThenSteps(parsed);
		}

		// Customize steps based on parsed input
		given = this.customizeSteps(given, parsed);
		when = this.customizeSteps(when, parsed);
		then = this.customizeSteps(then, parsed);

		return {
			feature,
			scenario,
			given,
			when,
			then
		};
	}

	private static generateFeatureName(parsed: ParsedInput): string {
		const actionMap: Record<string, string> = {
			login: 'User Authentication',
			purchase: 'Product Purchase',
			search: 'Content Search',
			create: 'Content Creation',
			update: 'Content Management',
			delete: 'Content Management'
		};

		return actionMap[parsed.action] || this.capitalizeWords(parsed.goal) || 'Application Feature';
	}

	private static generateScenarioName(parsed: ParsedInput): string {
		const actor = this.capitalizeWords(parsed.actor);
		const goal = parsed.goal;
		
		if (goal.length > 50) {
			return `${actor} ${parsed.action}s successfully`;
		}
		
		return `${actor} ${goal}`;
	}

	private static generateGivenSteps(parsed: ParsedInput): string[] {
		const steps = [`I am a ${parsed.actor}`];
		
		if (parsed.context) {
			steps.push(`I am ${parsed.context}`);
		}
		
		steps.push('I have access to the application');
		
		return steps;
	}

	private static generateWhenSteps(parsed: ParsedInput): string[] {
		const steps = [];
		
		if (parsed.action === 'create') {
			steps.push('I navigate to the creation form');
			steps.push('I fill in the required information');
			steps.push('I submit the form');
		} else if (parsed.action === 'search') {
			steps.push('I enter my search criteria');
			steps.push('I initiate the search');
		} else {
			steps.push(`I attempt to ${parsed.goal}`);
			steps.push('I follow the required process');
		}
		
		return steps;
	}

	private static generateThenSteps(parsed: ParsedInput): string[] {
		const steps = [];
		
		if (parsed.action === 'create') {
			steps.push('The item should be created successfully');
			steps.push('I should see a confirmation message');
		} else if (parsed.action === 'search') {
			steps.push('I should see relevant search results');
			steps.push('The results should match my criteria');
		} else {
			steps.push('The action should complete successfully');
			steps.push('I should receive appropriate feedback');
		}
		
		return steps;
	}

	private static customizeSteps(steps: string[], parsed: ParsedInput): string[] {
		return steps.map(step => {
			// Replace generic terms with specific ones from the input
			let customizedStep = step;
			
			if (parsed.context && step.includes('user')) {
				customizedStep = customizedStep.replace(/user/gi, parsed.context);
			}
			
			return customizedStep;
		});
	}

	private static capitalizeWords(text: string): string {
		return text.split(' ')
			.map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
			.join(' ');
	}

	public static formatGherkinOutput(story: GherkinStory): string {
		let output = `Feature: ${story.feature}\n\n`;
		output += `  Scenario: ${story.scenario}\n`;
		
		story.given.forEach(step => {
			output += `    Given ${step}\n`;
		});
		
		story.when.forEach(step => {
			output += `    When ${step}\n`;
		});
		
		story.then.forEach(step => {
			output += `    Then ${step}\n`;
		});
		
		return output;
	}

	public static generateMultipleExamples(input: string): GherkinStory[] {
		const baseStory = this.generateGherkinStory(input);
		const examples = [baseStory];
		
		// Generate alternative scenarios
		const parsed = this.parseNaturalLanguage(input);
		
		// Happy path
		if (!input.toLowerCase().includes('happy') && !input.toLowerCase().includes('success')) {
			const happyPath = { ...baseStory };
			happyPath.scenario = `${parsed.actor} successfully ${parsed.goal} (Happy Path)`;
			examples.push(happyPath);
		}
		
		// Error case
		const errorCase = { ...baseStory };
		errorCase.scenario = `${this.capitalizeWords(parsed.actor)} encounters an error while ${parsed.goal}`;
		errorCase.given = [...baseStory.given, 'The system has a temporary issue'];
		errorCase.then = ['I should see an appropriate error message', 'I should be able to retry the action'];
		examples.push(errorCase);
		
		return examples;
	}
}