<script lang="ts">
	import { GherkinGenerator, type GherkinStory } from '$lib/gherkin-generator.js';
	import { Copy, Download, Sparkles, FileText, Users, Zap } from 'lucide-svelte';

	let naturalLanguageInput = '';
	let generatedStories: GherkinStory[] = [];
	let isGenerating = false;
	let showMultipleExamples = false;
	let copySuccess = false;

	const exampleInputs = [
		"As a customer, I want to login to my account so that I can view my order history",
		"A user should be able to search for products by name and category",
		"As an admin, I need to create new user accounts with different permission levels",
		"A customer wants to purchase items and complete checkout with payment",
		"Users should be able to update their profile information and save changes"
	];

	function generateStories() {
		if (!naturalLanguageInput.trim()) return;
		
		isGenerating = true;
		
		// Simulate processing time for better UX
		setTimeout(() => {
			if (showMultipleExamples) {
				generatedStories = GherkinGenerator.generateMultipleExamples(naturalLanguageInput);
			} else {
				generatedStories = [GherkinGenerator.generateGherkinStory(naturalLanguageInput)];
			}
			isGenerating = false;
		}, 800);
	}

	function useExample(example: string) {
		naturalLanguageInput = example;
		generateStories();
	}

	function copyToClipboard(text: string) {
		navigator.clipboard.writeText(text).then(() => {
			copySuccess = true;
			setTimeout(() => copySuccess = false, 2000);
		});
	}

	function downloadAsFile(content: string, filename: string) {
		const blob = new Blob([content], { type: 'text/plain' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = filename;
		a.click();
		URL.revokeObjectURL(url);
	}

	function getAllStoriesAsText(): string {
		return generatedStories
			.map(story => GherkinGenerator.formatGherkinOutput(story))
			.join('\n---\n\n');
	}

	$: formattedStories = generatedStories.map(story => GherkinGenerator.formatGherkinOutput(story));
</script>

<svelte:head>
	<title>Gherkin Story Generator</title>
	<meta name="description" content="Convert natural language into well-structured Gherkin user stories for behavior-driven development." />
</svelte:head>

<div class="min-h-screen">
	<!-- Header -->
	<header class="bg-white shadow-sm border-b border-gray-200">
		<div class="max-w-6xl mx-auto px-4 py-6">
			<div class="flex items-center gap-3 mb-2">
				<div class="p-2 bg-blue-500 rounded-lg">
					<FileText class="w-6 h-6 text-white" />
				</div>
				<h1 class="text-3xl font-bold text-gray-800">Gherkin Story Generator</h1>
			</div>
			<p class="text-gray-600 max-w-2xl">
				Transform natural language requirements into well-structured Gherkin user stories for behavior-driven development (BDD).
			</p>
		</div>
	</header>

	<!-- Main Content -->
	<main class="max-w-6xl mx-auto px-4 py-8">
		<!-- Input Section -->
		<section class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h2 class="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
				<Sparkles class="w-5 h-5 text-blue-500" />
				Describe Your User Story
			</h2>
			
			<div class="space-y-4">
				<div>
					<label for="input" class="block text-sm font-medium text-gray-700 mb-2">
						Natural Language Input
					</label>
					<textarea
						id="input"
						bind:value={naturalLanguageInput}
						placeholder="Example: As a customer, I want to login to my account so that I can view my order history"
						class="form-textarea"
						rows="4"
					></textarea>
				</div>

				<div class="flex flex-wrap items-center gap-4">
					<button
						on:click={generateStories}
						disabled={!naturalLanguageInput.trim() || isGenerating}
						class="btn btn-primary flex items-center gap-2"
					>
						{#if isGenerating}
							<div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
							Generating...
						{:else}
							<Zap class="w-4 h-4" />
							Generate Gherkin Stories
						{/if}
					</button>

					<label class="flex items-center gap-2 text-sm text-gray-600">
						<input
							type="checkbox"
							bind:checked={showMultipleExamples}
							class="rounded border-gray-300"
						/>
						Generate multiple scenarios (happy path & error cases)
					</label>
				</div>
			</div>
		</section>

		<!-- Example Inputs -->
		<section class="bg-white rounded-xl shadow-lg p-6 mb-8">
			<h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
				<Users class="w-5 h-5 text-green-500" />
				Example User Stories
			</h3>
			<div class="grid gap-3 md:grid-cols-2">
				{#each exampleInputs as example}
					<button
						on:click={() => useExample(example)}
						class="text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors duration-150 text-sm text-gray-700"
					>
						{example}
					</button>
				{/each}
			</div>
		</section>

		<!-- Generated Stories -->
		{#if generatedStories.length > 0}
			<section class="space-y-6">
				<div class="flex items-center justify-between">
					<h3 class="text-xl font-semibold text-gray-800">Generated Gherkin Stories</h3>
					<div class="flex gap-2">
						<button
							on:click={() => copyToClipboard(getAllStoriesAsText())}
							class="btn btn-secondary flex items-center gap-2 text-sm"
						>
							<Copy class="w-4 h-4" />
							{copySuccess ? 'Copied!' : 'Copy All'}
						</button>
						<button
							on:click={() => downloadAsFile(getAllStoriesAsText(), 'gherkin-stories.feature')}
							class="btn btn-secondary flex items-center gap-2 text-sm"
						>
							<Download class="w-4 h-4" />
							Download
						</button>
					</div>
				</div>

				{#each generatedStories as story, index}
					<div class="bg-white rounded-xl shadow-lg overflow-hidden">
						<div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
							<h4 class="font-semibold text-gray-800">
								{story.feature} - {story.scenario}
							</h4>
						</div>
						
						<div class="p-6">
							<div class="relative">
								<pre class="code-block">{formattedStories[index]}</pre>
								<button
									on:click={() => copyToClipboard(formattedStories[index])}
									class="absolute top-4 right-4 p-2 bg-gray-700 hover:bg-gray-600 rounded text-white transition-colors duration-150"
									title="Copy to clipboard"
								>
									<Copy class="w-4 h-4" />
								</button>
							</div>
						</div>
					</div>
				{/each}
			</section>
		{/if}

		<!-- Features Section -->
		<section class="mt-12 bg-white rounded-xl shadow-lg p-6">
			<h3 class="text-xl font-semibold text-gray-800 mb-6 text-center">Features</h3>
			<div class="grid md:grid-cols-3 gap-6">
				<div class="text-center">
					<div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
						<Sparkles class="w-6 h-6 text-blue-600" />
					</div>
					<h4 class="font-semibold text-gray-800 mb-2">Smart Parsing</h4>
					<p class="text-sm text-gray-600">
						Automatically extracts actors, actions, and goals from natural language descriptions.
					</p>
				</div>
				
				<div class="text-center">
					<div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
						<FileText class="w-6 h-6 text-green-600" />
					</div>
					<h4 class="font-semibold text-gray-800 mb-2">Gherkin Format</h4>
					<p class="text-sm text-gray-600">
						Generates properly formatted Gherkin scenarios with Given-When-Then structure.
					</p>
				</div>
				
				<div class="text-center">
					<div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
						<Users class="w-6 h-6 text-purple-600" />
					</div>
					<h4 class="font-semibold text-gray-800 mb-2">Multiple Scenarios</h4>
					<p class="text-sm text-gray-600">
						Generates both happy path and error case scenarios for comprehensive testing.
					</p>
				</div>
			</div>
		</section>
	</main>

	<!-- Footer -->
	<footer class="mt-16 bg-gray-50 py-8">
		<div class="max-w-6xl mx-auto px-4 text-center text-gray-600">
			<p>Built with Svelte for Behavior-Driven Development (BDD)</p>
		</div>
	</footer>
</div>

<style>
	.animate-spin {
		animation: spin 1s linear infinite;
	}
	
	@keyframes spin {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}
</style>
