import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "../../contexts/AuthContext";
import { useCategories } from "../../hooks/useCategories";
import { createPost } from "../../services/postService";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import TextArea from "../../components/ui/TextArea";
import RichTextEditor from "../../components/post/RichTextEditor";
import MarkdownEditor from "../../components/post/MarkdownEditor";
import ImageUpload from "../../components/post/ImageUpload";
import LoadingSpinner, {
  ButtonLoader,
} from "../../components/ui/LoadingSpinner";
import Card, {
  CardBody,
  CardHeader,
  CardFooter,
} from "../../components/ui/Card";
import toast from "react-hot-toast";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const postSchema = z.object({
  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(100, "Title must be at most 100 characters"),
  summary: z
    .string()
    .min(10, "Summary must be at least 10 characters")
    .max(200, "Summary must be at most 200 characters"),
  content: z.string().min(50, "Your story needs at least 50 characters"),
  format: z.enum(["rich", "markdown"]),
  image: z.string().optional(),
  category: z.string().min(1, "Choose a category"),
  tags: z.string().refine(
    (val) => {
      // Allow empty tags
      if (!val) return true;
      // Check if tags are properly formatted
      const tags = val.split(",").map((tag) => tag.trim());
      return tags.every(
        (tag) =>
          tag.length > 0 && tag.length <= 20 && /^[a-zA-Z0-9_-]+$/.test(tag),
      );
    },
    {
      message:
        "Tags must be separated by commas and only contain letters, numbers, underscores, or hyphens",
    },
  ),
});

type PostFormData = z.infer<typeof postSchema>;

const CreatePostPage: React.FC = () => {
  useDocumentTitle("Write a story");
  const location = useLocation();
  const firstStory = !!(location.state as { firstStory?: boolean } | null)
    ?.firstStory;
  const { user } = useAuth();
  const {
    categories,
    isLoading: categoriesLoading,
    error: categoriesError,
  } = useCategories();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<PostFormData>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      summary: "",
      content: "",
      format: "rich" as const,
      image: "",
      category: "",
      tags: "",
    },
  });

  const selectedFormat = watch("format");
  const onSubmit = async (data: PostFormData) => {
    if (!user) return;

    setIsSubmitting(true);
    try {
      // Transform tags from comma-separated string to array
      const tagsArray = data.tags
        ? data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : [];

      const postData = {
        ...data,
        tags: tagsArray,
      };

      const newPost = await createPost(postData);
      toast.success("Your story is published");
      navigate(`/post/${newPost.id}`);
    } catch (error) {
      console.error("Failed to create post:", error);
      toast.error(
        "Couldn’t publish your story. Your writing is still here; try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl pb-8">
      <hr className="border-rule" />
      <div className="mb-8 mt-6">
        <h1 className="font-head text-head-lg">
          {firstStory ? "Your first story" : "Write a story"}
        </h1>
        <p className="mt-3 max-w-2xl font-serif text-lede text-ink-2">
          Give it a title, a line that draws readers in, and a section to run
          in. You can edit it after it’s published.
        </p>
      </div>

      <Card className="">
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <Input
              label="Title"
              type="text"
              placeholder="What’s your story called?"
              {...register("title")}
              className="font-head text-head-sm"
              error={errors.title?.message}
              fullWidth
            />

            <TextArea
              label="Summary"
              placeholder="One or two sentences that make someone want to read on"
              {...register("summary")}
              className="font-serif text-summary"
              error={errors.summary?.message}
              fullWidth
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="mb-1.5 block font-label text-label text-ink-2">
                  Format
                </label>
                <div className="flex space-x-4">
                  <label className="flex min-h-[44px] cursor-pointer items-center">
                    <input
                      type="radio"
                      value="rich"
                      {...register("format")}
                      className="mr-2 text-press-fg focus:ring-press-fg/40"
                    />
                    <span className="text-sm text-ink">Rich text</span>
                  </label>
                  <label className="flex min-h-[44px] cursor-pointer items-center">
                    <input
                      type="radio"
                      value="markdown"
                      {...register("format")}
                      className="mr-2 text-press-fg focus:ring-press-fg/40"
                    />
                    <span className="text-sm text-ink">Markdown</span>
                  </label>
                </div>
                {errors.format && (
                  <p className="mt-1 text-sm text-danger">
                    {errors.format.message}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block font-label text-label text-ink-2">
                  Category
                </label>
                {categoriesLoading || categoriesError ? (
                  <select
                    disabled
                    aria-label="Category"
                    className="field text-ink-3"
                  >
                    <option>
                      {categoriesError
                        ? "Couldn't load categories. Refresh to try again."
                        : "Loading categories…"}
                    </option>
                  </select>
                ) : (
                  <select
                    {...register("category")}
                    className={`field ${errors.category ? "border-danger" : ""}`}
                  >
                    <option value="">Choose a section</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                )}
                {errors.category && (
                  <p className="mt-1 text-sm text-danger">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <Input
                label="Tags (comma separated)"
                type="text"
                placeholder="reactjs, webdev, tutorial"
                {...register("tags")}
                error={errors.tags?.message}
                fullWidth
              />
            </div>

            <div>
              <label className="mb-1.5 block font-label text-label text-ink-2">
                Cover image (optional)
              </label>
              <Controller
                name="image"
                control={control}
                render={({ field }) => (
                  <ImageUpload
                    value={field.value || ""}
                    onChange={field.onChange}
                    error={errors.image?.message}
                  />
                )}
              />
            </div>

            <div>
              <label className="mb-1.5 block font-label text-label text-ink-2">
                Your story
              </label>
              <Controller
                name="content"
                control={control}
                render={({ field }) =>
                  selectedFormat === "markdown" ? (
                    <MarkdownEditor
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.content?.message}
                      placeholder="Start writing. Markdown works here: # for headings, *asterisks* for emphasis."
                    />
                  ) : (
                    <RichTextEditor
                      value={field.value}
                      onChange={field.onChange}
                      error={errors.content?.message}
                    />
                  )
                }
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0 pt-6 border-t border-rule-soft">
              <div className="text-sm text-ink-2">
                {selectedFormat === "markdown"
                  ? "Writing in Markdown. Switch to rich text above if you’d rather format as you go."
                  : "Writing in rich text. Switch to Markdown above if you prefer plain-text formatting."}
              </div>
              <div className="flex space-x-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/")}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} size="lg">
                  {isSubmitting ? (
                    <>
                      <ButtonLoader />
                      <span className="ml-2">Publishing…</span>
                    </>
                  ) : (
                    "Publish story"
                  )}
                </Button>
              </div>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  );
};

export default CreatePostPage;
