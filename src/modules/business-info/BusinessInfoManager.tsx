"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Business, BusinessFormData, FormStep } from "./types";
import {
  getAllBusinesses,
  createBusiness,
  updateBusiness,
} from "./api/business-info.api";

import WelcomeStep from "./components/WelcomeStep";
import NameStep from "./components/NameStep";
import DescriptionStep from "./components/DescriptionStep";
import ModelStep from "./components/BusinessModelStep";
import IndustryStep from "./components/IndustryStep";
import ScaleStep from "./components/ScaleStep";
import CustomerStep from "./components/CustomerStep";
import ChannelsStep from "./components/BusinessChannelsStep";
import PreQuizStep from "./components/PreQuizStep";
import QuizStep from "./components/QuizStep";
import SummaryStep from "./components/SummaryStep";

export default function BusinessInfoManager() {
  const router = useRouter();
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState<FormStep>("welcome");

  const [formData, setFormData] = useState<BusinessFormData>({
    name: "",
    description: "",
    model: "",
    industry_sector: "",
    operation_scale: "",
    customer_type: [],
    financial_literacy_level: "",
    sales_channels_type: [],
  });

  const steps: FormStep[] = [
    "welcome",
    "name",
    "description",
    "model",
    "industry",
    "scale",
    "customers",
    "channels",
    "pre-quiz",
    "quiz",
    "summary",
  ];

  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      console.log("Fetching business data...");

      const data = await getAllBusinesses();
      console.log("Business data received:", data);

      const existingBusiness = data?.[0] || null;
      setBusiness(existingBusiness);

      if (existingBusiness) {
        setFormData({
          name: existingBusiness.name,
          description: existingBusiness.description,
          model: existingBusiness.model,
          industry_sector: existingBusiness.industry_sector,
          operation_scale: existingBusiness.operation_scale,
          customer_type: existingBusiness.customer_type,
          financial_literacy_level: existingBusiness.financial_literacy_level,
          sales_channels_type: existingBusiness.sales_channels_type,
        });
        setCurrentStep("summary");
      } else {
        console.log("No business found, starting from welcome step");
        setCurrentStep("welcome");
      }
    } catch (error) {
      console.error("Error fetching businesses:", error);
      toast.error("Gagal memuat data bisnis");
      setCurrentStep("welcome");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  const nextStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const prevStep = () => {
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const updateFormData = (field: keyof BusinessFormData, value: unknown) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSkipQuiz = (level: string) => {
    updateFormData("financial_literacy_level", level);
    setCurrentStep("summary");
  };

  const handleSubmit = async () => {
    try {
      if (business) {
        await updateBusiness(business.id, formData);
        toast.success("Data bisnis berhasil diperbarui");
      } else {
        await createBusiness(formData);
        toast.success(
          "Data bisnis berhasil disimpan! Mengarahkan ke dashboard..."
        );
      }

      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (error) {
      console.error("Error saving business:", error);
      toast.error("Gagal menyimpan data bisnis");
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="text-white text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-lg">Memuat data bisnis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="h-full overflow-y-auto">
        <div className="min-h-full flex items-center justify-center p-4 md:pl-20 lg:pl-24">
          <AnimatePresence mode="wait">
            {currentStep === "welcome" && (
              <WelcomeStep key="welcome" onNext={nextStep} />
            )}

            {currentStep === "name" && (
              <NameStep
                key="name"
                value={formData.name}
                onChange={(value) => updateFormData("name", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "description" && (
              <DescriptionStep
                key="description"
                businessName={formData.name}
                value={formData.description}
                onChange={(value) => updateFormData("description", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "model" && (
              <ModelStep
                key="model"
                businessName={formData.name}
                value={formData.model}
                onChange={(value) => updateFormData("model", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "industry" && (
              <IndustryStep
                key="industry"
                businessName={formData.name}
                value={formData.industry_sector}
                onChange={(value) => updateFormData("industry_sector", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "scale" && (
              <ScaleStep
                key="scale"
                businessName={formData.name}
                value={formData.operation_scale}
                onChange={(value) => updateFormData("operation_scale", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "customers" && (
              <CustomerStep
                key="customers"
                businessName={formData.name}
                value={formData.customer_type}
                onChange={(value) => updateFormData("customer_type", value)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "channels" && (
              <ChannelsStep
                key="channels"
                businessName={formData.name}
                value={formData.sales_channels_type}
                onChange={(value) =>
                  updateFormData("sales_channels_type", value)
                }
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {currentStep === "pre-quiz" && (
              <PreQuizStep
                key="pre-quiz"
                onNext={nextStep}
                onBack={prevStep}
                onSkipQuiz={handleSkipQuiz}
              />
            )}

            {currentStep === "quiz" && (
              <QuizStep
                key="quiz"
                onComplete={(level) => {
                  updateFormData("financial_literacy_level", level);
                  nextStep();
                }}
                onBack={prevStep}
              />
            )}

            {currentStep === "summary" && (
              <SummaryStep
                key="summary"
                formData={formData}
                isEditing={!!business}
                onSubmit={handleSubmit}
                onEdit={() => setCurrentStep("name")}
                onBack={prevStep}
              />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
