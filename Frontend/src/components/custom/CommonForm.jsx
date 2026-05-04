import { useEffect, useCallback, useMemo } from "react";
import { Loader, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../ui/select";

import { useDispatch, useSelector } from "react-redux";
import { clearError } from "../../store/slices/authSlice";

const CommonForm = ({
  formControls,
  formData,
  setFormData,
  handleSubmit,
  buttonText,
}) => {
  const { isLoading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState({});

  useEffect(() => {
    dispatch(clearError());
  }, []);

  // ! Memoizing function to Avoid recreation on each render
  const renderComponent = useCallback(
    (controlItem) => {
      const { focus, componentType, ...inputProps } = controlItem;

      switch (componentType) {
        case "textarea":
          return (
            <Textarea
              {...inputProps}
              value={formData[inputProps.name]}
              onChange={(e) =>
                setFormData({ ...formData, [inputProps.name]: e.target.value })
              }
            />
          );

        case "select":
          return (
            <Select
              value={formData[inputProps.name]}
              onValueChange={(value) =>
                setFormData({ ...formData, [inputProps.name]: value })
              }
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={inputProps.placeholder} />
              </SelectTrigger>

              <SelectContent>
                {inputProps.options.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          );

        default:
          const isPassword = inputProps.type === 'password';
          const isEmail = inputProps.name === 'email';
          const isName = inputProps.name === 'name';
          const isVisible = showPassword[inputProps.name] || false;
          
          return (
            <div className="relative">
              {isEmail && (
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              )}
              {isPassword && (
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              )}
              {isName && (
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              )}
              <Input
                {...inputProps}
                type={isPassword && isVisible ? 'text' : inputProps.type}
                value={formData[inputProps.name]}
                onChange={(e) =>
                  setFormData({ ...formData, [inputProps.name]: e.target.value })
                }
                autoFocus={focus || false}
                className={`pl-10 transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  isPassword ? 'pr-10' : ''
                }`}
              />
              {isPassword && (
                <button
                  type="button"
                  onClick={() => setShowPassword({
                    ...showPassword,
                    [inputProps.name]: !isVisible
                  })}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {isVisible ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              )}
            </div>
          );
      }
    },
    [formData, setFormData]
  );

  // ! // Memoizing formControls to avoid unnecessary re-renders
  const renderControls = useMemo(() => {
    return formControls.map((controlItem) => (
      <div className="grid w-full gap-2" key={controlItem.name}>
        <Label className="mb-1 text-sm font-medium text-gray-700 transition-colors">
          {controlItem.label}
        </Label>
        <div className="animate-fadeIn">
          {renderComponent(controlItem)}
        </div>
      </div>
    ));
  }, [formControls, renderComponent]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col gap-4 animate-slideUp">
        {renderControls}
      </div>

      {error && (
        <div className="animate-shake">
          <p className="text-sm text-center mt-3 font-medium text-red-500 bg-red-50 p-3 rounded-lg border border-red-200">
            {error}
          </p>
        </div>
      )}

      <Button 
        type="submit" 
        disabled={isLoading} 
        className="mt-6 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 text-white font-semibold shadow-lg"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Loader className="w-5 h-5 animate-spin mr-2" />
            Processing...
          </div>
        ) : (
          <span className="flex items-center justify-center">
            {buttonText}
          </span>
        )}
      </Button>
    </form>
  );
};

export default CommonForm;
