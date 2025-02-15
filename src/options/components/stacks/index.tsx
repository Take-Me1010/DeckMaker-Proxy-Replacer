type StackProps = {
  flexDirection: "row" | "column";
  alignItems?: "center" | "flex-start" | "flex-end";
  gap?: 0 | 0.5 | 1 | 2 | 4;
} & React.PropsWithChildren;

export const Stack = ({
  children,
  flexDirection,
  alignItems = "center",
  gap = 0,
  ...props
}: StackProps & React.ComponentPropsWithoutRef<"div">) => {
  return (
    <div
      {...props}
      style={{
        ...props.style,
        display: "flex",
        flexDirection,
        alignItems,
        gap: `${gap}rem`,
      }}
    >
      {children}
    </div>
  );
};

export const HStack = ({
  gap,
  children,
  alignItems = "center",
  ...props
}: Omit<StackProps, "flexDirection"> & React.ComponentPropsWithoutRef<"div">) => {
  return (
    <Stack flexDirection="row" gap={gap} alignItems={alignItems} {...props}>
      {children}
    </Stack>
  );
};

export const VStack = ({
  gap,
  children,
  alignItems = "center",
  ...props
}: Omit<StackProps, "flexDirection"> & React.ComponentPropsWithoutRef<"div">) => {
  return (
    <Stack flexDirection="column" gap={gap} alignItems={alignItems} {...props}>
      {children}
    </Stack>
  );
};
