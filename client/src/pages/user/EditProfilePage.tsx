import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../contexts/AuthContext";
import { getUserProfile } from "../../services/authService";
import { uploadImage } from "../../services/cloudinaryService";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import TextArea from "../../components/ui/TextArea";
import Card, { CardBody, CardHeader } from "../../components/ui/Card";
import Avatar from "../../components/ui/Avatar";
import toast from "react-hot-toast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const profileSchema = z.object({
  username: z
    .string()
    .min(3, "Use at least 3 characters")
    .max(20, "Use 20 characters or fewer")
    .regex(/^[a-zA-Z0-9_]+$/, "Use only letters, numbers and underscores (_)"),
  bio: z.string().max(200, "Keep your bio to 200 characters").optional(),
  email: z.string().email("Enter an email address, like name@example.com"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const EditProfilePage: React.FC = () => {
  useDocumentTitle("Edit your page");
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string | undefined>(
    user?.profilePicture,
  );
  const [profileBackground, setProfileBackground] = useState<
    string | undefined
  >(user?.profileBackground);
  const [fileUploadError, setFileUploadError] = useState<string | null>(null);
  const [backgroundUploadError, setBackgroundUploadError] = useState<
    string | null
  >(null);
  const [isUploadingBackground, setIsUploadingBackground] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  });

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        const userData = await getUserProfile();
        reset({
          username: userData.profile.username,
          email: userData.profile.email,
          bio: userData.profile.bio || "",
        });
        setProfilePicture(userData.profile.profilePicture);
        setProfileBackground(userData.profile.profileBackground);
      } catch (error) {
        console.error("Failed to load user profile:", error);
        toast.error("Couldn’t load your page");
      } finally {
        setIsLoading(false);
      }
    };

    loadUserProfile();
  }, [reset]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setFileUploadError("That image is over 5 MB. Choose a smaller one.");
      return;
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      setFileUploadError("That file isn’t an image. Use a JPG, PNG or GIF.");
      return;
    }

    try {
      setFileUploadError(null);
      const imageUrl = await uploadImage(file);
      setProfilePicture(imageUrl);
    } catch (error) {
      console.error("Failed to upload image:", error);
      setFileUploadError("Couldn’t upload that picture. Try again.");
    }
  };

  const handleBackgroundChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file size (limit to 10MB for background images)
    if (file.size > 10 * 1024 * 1024) {
      setBackgroundUploadError(
        "That image is over 10 MB. Choose a smaller one.",
      );
      return;
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      setBackgroundUploadError(
        "That file isn’t an image. Use a JPG, PNG or GIF.",
      );
      return;
    }

    try {
      setBackgroundUploadError(null);
      setIsUploadingBackground(true);
      const imageUrl = await uploadImage(file);
      setProfileBackground(imageUrl);
    } catch (error) {
      console.error("Failed to upload background image:", error);
      setBackgroundUploadError("Couldn’t upload that image. Try again.");
    } finally {
      setIsUploadingBackground(false);
    }
  };

  const removeBackground = () => {
    setProfileBackground(undefined);
    setBackgroundUploadError(null);
  };

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);
    try {
      await updateProfile({
        ...data,
        profilePicture,
        profileBackground,
      });
      toast.success("Your page is updated");
      navigate("/profile");
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast.error("Couldn’t save your page. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[calc(100vh-64px)]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-press-fg"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <h1 className="text-ink mb-6 font-head text-head-md">Edit your page</h1>

      <Card>
        <CardHeader>
          <div className="flex items-center">
            <div className="relative">
              <Avatar
                src={profilePicture}
                fallback={user?.username}
                size="xl"
              />
              <label
                htmlFor="profilePicture"
                aria-label="Change your profile picture"
                title="Change your profile picture"
                className="absolute bottom-0 right-0 bg-sheet p-1 cursor-pointer border border-rule-soft hover:bg-sheet transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 text-ink-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0118.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <input
                  type="file"
                  id="profilePicture"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                />
              </label>
            </div>
            <div className="ml-4">
              <h2 className="font-head text-head-sm text-ink">
                {user?.username}
              </h2>
              <p className="text-meta text-ink-3">
                Use the camera button to change your picture. JPG, PNG or GIF,
                up to 5 MB.
              </p>
              {fileUploadError && (
                <p role="alert" className="mt-1 text-meta text-danger">
                  {fileUploadError}
                </p>
              )}
            </div>
          </div>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Username"
              type="text"
              {...register("username")}
              error={errors.username?.message}
              fullWidth
            />

            <Input
              label="Email"
              type="email"
              {...register("email")}
              error={errors.email?.message}
              fullWidth
            />

            <TextArea
              label="Bio"
              placeholder="A line or two about what you write or like to read"
              hint="Shown on your page. Up to 200 characters."
              {...register("bio")}
              error={errors.bio?.message}
              fullWidth
            />

            {/* Profile Background Section */}
            <fieldset className="space-y-3">
              <legend className="mb-3 font-label text-label text-ink-2">
                Background image
              </legend>

              {/* Background Preview */}
              {profileBackground ? (
                <div className="relative">
                  <div
                    className="w-full h-32 bg-cover bg-center border border-rule-soft"
                    style={{ backgroundImage: `url(${profileBackground})` }}
                  />
                  <button
                    type="button"
                    onClick={removeBackground}
                    className="absolute top-2 right-2 bg-danger hover:bg-danger text-press-on p-1 transition-colors"
                    title="Remove background image"
                    aria-label="Remove background image"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ) : (
                <div className="w-full h-32 bg-sheet border-2 border-dashed border-rule-soft flex items-center justify-center">
                  <p className="text-sm text-ink-3">No background image</p>
                </div>
              )}

              {/* Upload Background Button */}
              <div className="flex items-center space-x-3">
                <label
                  htmlFor="profileBackground"
                  className={`inline-flex items-center px-3 py-2 border border-rule-soft    text-sm font-medium text-ink-2  bg-sheet  hover:bg-sheet  cursor-pointer transition-colors ${
                    isUploadingBackground ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                >
                  {isUploadingBackground ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-rule mr-2"></div>
                      Uploading…
                    </>
                  ) : (
                    <>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                        />
                      </svg>
                      {profileBackground ? "Replace image" : "Upload image"}
                    </>
                  )}
                  <input
                    type="file"
                    id="profileBackground"
                    className="hidden"
                    accept="image/*"
                    onChange={handleBackgroundChange}
                    disabled={isUploadingBackground}
                  />
                </label>

                {profileBackground && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={removeBackground}
                  >
                    Remove image
                  </Button>
                )}
              </div>

              {backgroundUploadError && (
                <p role="alert" className="text-meta text-danger">
                  {backgroundUploadError}
                </p>
              )}

              <p className="text-meta text-ink-3">
                Wide images work best: 1200 × 400 px or larger, up to 10 MB.
              </p>
            </fieldset>

            <div className="flex justify-end space-x-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/profile")}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                isLoading={isSubmitting}
                disabled={isSubmitting || isUploadingBackground}
              >
                Save changes
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default EditProfilePage;
