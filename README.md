# Textify - AI Text Summarization Tool

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.32-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

A modern, AI-powered text summarization application built with Next.js and Hugging Face models. Transform complex content into clear, digestible summaries in seconds with AI precision.

🔗 **Repository**: [GitHub](https://github.com/BoringCookiie/Textify-AI-powered-tool-that-summarizes-long-text)

## ✨ Features

- 🤖 AI-powered text summarization using Hugging Face models
- 🎨 Modern, responsive UI with dark/light theme support
- ⚡ Real-time summarization with customizable length options
- 🔒 Secure API key management
- 📱 Mobile-friendly interface

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **AI/ML**: Hugging Face Transformers API
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel-ready

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- Hugging Face account and API token

### Installation

1. Clone the repository:
```bash
git clone https://github.com/BoringCookiie/Textify-AI-powered-tool-that-summarizes-long-text.git
cd Textify-AI-powered-tool-that-summarizes-long-text
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Edit `.env.local` and add your Hugging Face API key:
```env
HUGGINGFACE_API_KEY=your_actual_token_here
HUGGINGFACE_MODEL_NAME=Falconsai/text_summarization
```

### Getting Your Hugging Face API Key

1. Go to [Hugging Face Settings](https://huggingface.co/settings/tokens)
2. Click "New token"
3. Give it a name (e.g., "Textify App")
4. Select "Read" permissions
5. Copy the generated token
6. Paste it in your `.env.local` file

### Running the Application

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Models

- `Falconsai/text_summarization` (default)
- `facebook/bart-large-cnn`
- `google/pegasus-xsum`

To use a different model, update the `HUGGINGFACE_MODEL_NAME` in your `.env.local` file.

## Security Notes

- Never commit your `.env.local` file to version control
- The `.env.example` file is safe to commit as it contains no real tokens
- Your API keys are stored securely and never shared

## Deployment

When deploying to production:

1. Set your environment variables in your hosting platform
2. Ensure your Hugging Face API key has the necessary permissions
3. Consider using a more robust storage solution for production

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Hugging Face](https://huggingface.co/) for providing the AI models
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Radix UI](https://www.radix-ui.com/) for the accessible component primitives
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

⭐ **Star this repository if you found it helpful!**
