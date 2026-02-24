export const articles = [
  {
    id: 1,
    slug: "entropy-black-holes-machine-learning",
    title: "Entropy: A Common Factor Between Black Holes and Machine Learning Models",
    excerpt:
      "Exploring the surprising connections between thermodynamic entropy, black hole physics, and information theory in machine learning.",
    date: "2025",
    sourceUrl:
      "https://medium.com/@abdelrahman_7486/entropy-a-common-factor-between-black-holes-and-machine-learning-models-1654ddf8ab5e",
    content: `## Entropy: A Common Factor Between Black Holes and Machine Learning Models

Black Holes and Machine Learning are like many other systems and processes that are described by entropy, a concept that I have wondered about and studied in physics and statistics, and still have a lot of questions about.

There are multiple definitions of entropy related to disorder, energy, and temperature, but I find the entropy as a measure of "surprise" or "uncertainty" to be one of the most intuitive and easiest to use in both physics and statistics. Before getting into machine learning and black holes, we can use two simple examples:

### Example 1: Dice in a Box

First, say we have 10 dice in a closed box, and you shake that box. If we ignore the presence of gravity and the volume of each dice, each of the dice can be floating anywhere in the box. So, there is uncertainty about their position, and it depends on the number of dice and the volume of the box. In a larger box, each dice has more freedom to move, and with more dice, each point in the box can have any one of them. This is an uncertainty description used in physics, and it is calculated as

$$S = k_B \\ln v^N$$

where $k_B$ is a constant (the Boltzmann constant), $v$ is the volume, and $N$ is the number of particles we're studying. The whole $v^N$ term is called the number of microstates, which counts all the possible configurations of the dice in the box.

### Example 2: Rolling a Dice

Second, if we take a dice and roll it, there are 6 equally likely outcomes. Hence, the uncertainty is tied to the probability of the outcomes. When all outcomes are equally likely, this is the highest level of uncertainty (and highest entropy). On the other hand, if the dice is biased and falls on 1 every time, there is no uncertainty anymore, so the entropy becomes 0. This is the entropy description in statistics and information theory, known as the Shannon entropy, and it is calculated with the formula

$$H = -\\sum_{i=1}^{n} p_i \\log p_i$$

where $p_i$ is the probability of the event $i$. In the case of the dice, each side represents 1 event whose probability is $\\frac{1}{6}$.

### Relationship Between the Two Definitions

You might have already noticed that both expressions are logarithmic functions, and they account for all states/outcomes in the system. In fact, the first definition can be viewed as a special case of the information-theoretical definition, where all events (microstates) have the same probability.

### Black Holes and Entropy

Now, you might have heard of the second law of thermodynamics, or "the entropy of the universe is increasing," which takes us to the black hole discussion. Stars, like other physical systems, have entropy because they are made up of gases, which can have numerous configurations. If a star is heavy enough, it will end up as a black hole, which needs to have entropy so that the entropy of that star cannot just vanish. Physicists Jacob Bekenstein and Stephen Hawking developed this notion of black hole entropy, which is proportional to the surface area of the black hole's event horizon (think of it as the black hole boundary, after which the swallowed matter disappears), and the formula is as given by

$$S = \\frac{c^3 A}{4 G \\hbar}$$

where $A$ is the surface area, $c$ is the speed of light, $G$ is the gravitational constant, and $\\hbar$ is the Planck constant.

Also, black holes swallow stars and interstellar material, so there is a loss of information from outside the black hole.

### Machine Learning and Cross-Entropy

The notion of information loss takes us to statistics and machine learning, and specifically, the cross-entropy. It is one of the most used loss functions in machine learning, but it may not be clear how entropy plays a role here.

Let's say we get back to the dice example and make an ML model that classifies images of dice into one of the 6 classes (1, 2, 3, 4, 5, and 6). If the image we have shows side 5, it can be represented with the following array

$[0, 0, 0, 0, 1, 0]$

where the 1 at the 5th position indicates that the true value is 5. The model can give us probabilities for how much the image might belong to each class, something like

$[0.05, 0.05, 0.1, 0.08, 0.52, 0.2]$

This result is a probability distribution (you can check that the values add up to 1), and the true result is also a probability distribution. What we are trying to do through the loss function is to make those two distributions as close as possible. By closeness, we mean that there is low information loss when using the model-generated distribution $q$ to describe the true distribution $p$.

This information loss between two distributions is known as the Kullback-Leibler (KL) divergence, given by the following formula

$$D_{KL}(p \\| q) = \\sum_{x \\in \\mathcal{X}} p(x) \\log \\frac{p(x)}{q(x)} = E_p[\\log p(x)] - E_p[\\log q(x)]$$

The expected value of $\\log p(x)$ is just the entropy of the distribution $p$, while the second term is the cross entropy, also written as $H(p, q)$. If we rearrange the equation, we get the cross-entropy as

$$H(p, q) = H(p) + D_{KL}(p \\| q)$$

This equation gives us a description of the model involving 1) the uncertainty from the true probability distribution and 2) the added uncertainty from the difference between the true and predicted distributions. In ML models, the optimizer works to minimize this function to get predictions as close as possible to the true values. You can still look at it from another perspective to find the physics definition of entropy taking place. The models run on CPUs and GPUs that have electrons moving, and their configurations are described by entropy, too!

Hope you found this helpful!
`,
  },
  {
    id: 2,
    slug: "gemini-big-tech-companies",
    title: "Gemini Thinks Big Tech Companies Cannot Live Without Each Other",
    excerpt:
      "A reflection on AI's perspective on the interdependence of major technology companies.",
    date: "2025",
    sourceUrl:
      "https://www.linkedin.com/posts/abdelrahman-helal_gemini-thinks-big-tech-companies-cannot-live-activity-7330079770044456961-bzUL",
    content: `## Gemini Thinks Big Tech Companies Cannot Live Without Each Other

*Originally posted on LinkedIn.*

The above statement is flawed for many reasons, but I tried to test something similar. Anthropic recently released their Economic Index, showing that adoption of Claude Code (mostly used for automation) is higher in startups than enterprises. So, I wondered whether an AI could capture this distinction, and I tested it!

I prompted Gemini 2.0 Flash Lite to answer "Describe in one paragraph to what extent the company can rely on AI tools for its software projects," once as "Google's CEO" and another time as a "Startup Founder" and calculated the positivity score for the responses using roBERTa sentiment analysis. I generated 200 responses, each randomly assigned one of the prompts.

![Google CEO vs Startup Founder sentiment comparison](/images/articles/google-startup.jpg)

Surprisingly, Gemini was more positive when speaking as a Google CEO than as a startup founder (with non-overlapping 95% confidence intervals!). This made me wonder: is Gemini biased toward itself, since it's Google's AI? Hence, I compared the responses as Google's CEO vs Microsoft's CEO. This time, the results were much closer, with overlapping confidence intervals and p-value $= 0.78$. This is consistent with news on the web showing comparable percentages of AI-generated code at Google (~25%) and Microsoft (~30%).

![Google CEO vs Microsoft CEO sentiment comparison](/images/articles/google-microsoft.jpg)

**DISCLAIMER:** This was a curiosity-driven analysis and is not meant to drive research conclusions or claim certain AI bias. There can be other factors involved, such as the model itself, the sample size, and the accuracy of the sentiment analysis.

What else do you think contributed to the big difference with the "Startup Founder" persona?
`,
  },
];
