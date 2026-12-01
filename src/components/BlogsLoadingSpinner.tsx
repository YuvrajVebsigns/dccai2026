export default function BlogsLoadingSpinner() {
  return (
    <div className="col-span-full flex min-h-[300px] items-center justify-center">
      <div
        className="h-12 w-12 animate-spin rounded-full border-4 border-[#f1dada] border-t-[#8e0101]"
        role="status"
        aria-label="Loading blogs"
      />
    </div>
  );
}
