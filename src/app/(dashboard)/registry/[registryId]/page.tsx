interface Props {
  params: Promise<{ registryId: string }>;
}

const Page = async ({ params }: Props) => {
  const { registryId } = await params;

  return (
    <div className="flex items-center justify-center h-full w-full">
      <h1>{registryId}</h1>
    </div>
  );
};

export default Page;
