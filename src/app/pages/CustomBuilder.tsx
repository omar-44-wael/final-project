import { useState, useRef } from 'react';
import { Type, Image as ImageIcon, Download, RotateCw, Trash2, Plus, Minus } from 'lucide-react';
import { DesignElement } from '../types/product';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { motion } from 'motion/react';

export const CustomBuilder = () => {
  const [elements, setElements] = useState<DesignElement[]>([]);
  const [shirtColor, setShirtColor] = useState('#000000');
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const canvasRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const basePrice = 39.99;
  const totalPrice = basePrice * quantity;

  const shirtColors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#ffffff' },
    { name: 'Navy', value: '#1e3a8a' },
    { name: 'Gray', value: '#6b7280' },
    { name: 'Red', value: '#dc2626' },
    { name: 'Green', value: '#10b981' },
  ];

  const fonts = ['Arial', 'Times New Roman', 'Courier New', 'Georgia', 'Verdana', 'Impact'];

  const addText = () => {
    const newElement: DesignElement = {
      id: Date.now().toString(),
      type: 'text',
      content: 'Your Text',
      x: 150,
      y: 150,
      rotation: 0,
      scale: 1,
      fontSize: 32,
      fontFamily: 'Arial',
      color: shirtColor === '#ffffff' ? '#000000' : '#ffffff',
    };
    setElements([...elements, newElement]);
    setSelectedElement(newElement.id);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newElement: DesignElement = {
          id: Date.now().toString(),
          type: 'image',
          content: event.target?.result as string,
          x: 150,
          y: 150,
          rotation: 0,
          scale: 1,
        };
        setElements([...elements, newElement]);
        setSelectedElement(newElement.id);
      };
      reader.readAsDataURL(file);
    }
  };

  const updateElement = (id: string, updates: Partial<DesignElement>) => {
    setElements(elements.map(el => el.id === id ? { ...el, ...updates } : el));
  };

  const deleteElement = (id: string) => {
    setElements(elements.filter(el => el.id !== id));
    setSelectedElement(null);
  };

  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.effectAllowed = 'move';
    setSelectedElement(id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!selectedElement || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    updateElement(selectedElement, { x, y });
  };

  const selectedElementData = elements.find(el => el.id === selectedElement);

  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (elements.length === 0) {
      toast.error('Please add some design elements first');
      return;
    }
    toast.success('Custom design added to cart!');
    // In a real app, you would save the design and add it to cart
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Custom T-Shirt Builder</h1>
          <p className="text-gray-400">Design your perfect tee with our powerful builder</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Panel - Tools */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 space-y-4"
          >
            {/* Add Elements */}
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
              <h2 className="text-white font-semibold mb-4">Add Elements</h2>
              <div className="space-y-3">
                <button
                  onClick={addText}
                  className="w-full bg-[#10b981] text-black px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-[#0d9668] transition-colors"
                >
                  <Type className="w-5 h-5" />
                  <span>Add Text</span>
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full bg-[#1a1a1a] text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-[#262626] transition-colors border border-[#262626]"
                >
                  <ImageIcon className="w-5 h-5" />
                  <span>Upload Image</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>
            </div>

            {/* Shirt Color */}
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
              <h2 className="text-white font-semibold mb-4">Shirt Color</h2>
              <div className="grid grid-cols-3 gap-3">
                {shirtColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setShirtColor(color.value)}
                    className={`aspect-square rounded-lg border-2 transition-all ${
                      shirtColor === color.value
                        ? 'border-[#10b981] scale-110'
                        : 'border-[#262626] hover:border-gray-500'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Element Properties */}
            {selectedElementData && (
              <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
                <h2 className="text-white font-semibold mb-4">Properties</h2>
                
                {selectedElementData.type === 'text' && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Text</label>
                      <input
                        type="text"
                        value={selectedElementData.content}
                        onChange={(e) => updateElement(selectedElementData.id, { content: e.target.value })}
                        className="w-full bg-[#1a1a1a] text-white px-4 py-2 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Font</label>
                      <select
                        value={selectedElementData.fontFamily}
                        onChange={(e) => updateElement(selectedElementData.id, { fontFamily: e.target.value })}
                        className="w-full bg-[#1a1a1a] text-white px-4 py-2 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]"
                      >
                        {fonts.map(font => (
                          <option key={font} value={font}>{font}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Size: {selectedElementData.fontSize}px</label>
                      <input
                        type="range"
                        min="16"
                        max="72"
                        value={selectedElementData.fontSize}
                        onChange={(e) => updateElement(selectedElementData.id, { fontSize: parseInt(e.target.value) })}
                        className="w-full accent-[#10b981]"
                      />
                    </div>
                    <div>
                      <label className="text-gray-400 text-sm mb-2 block">Color</label>
                      <input
                        type="color"
                        value={selectedElementData.color}
                        onChange={(e) => updateElement(selectedElementData.id, { color: e.target.value })}
                        className="w-full h-10 bg-[#1a1a1a] rounded-lg border border-[#262626] cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                <div className="mt-4 space-y-3">
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Scale: {selectedElementData.scale.toFixed(1)}x</label>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={selectedElementData.scale}
                      onChange={(e) => updateElement(selectedElementData.id, { scale: parseFloat(e.target.value) })}
                      className="w-full accent-[#10b981]"
                    />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Rotation: {selectedElementData.rotation}°</label>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={selectedElementData.rotation}
                      onChange={(e) => updateElement(selectedElementData.id, { rotation: parseInt(e.target.value) })}
                      className="w-full accent-[#10b981]"
                    />
                  </div>
                  <button
                    onClick={() => deleteElement(selectedElementData.id)}
                    className="w-full bg-red-500/10 text-red-500 px-4 py-2 rounded-lg font-semibold flex items-center justify-center space-x-2 hover:bg-red-500/20 transition-colors border border-red-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>Delete Element</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>

          {/* Center - Canvas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <div className="bg-[#0a0a0a] rounded-lg p-8 border border-[#262626]">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-white font-semibold">Design Preview</h2>
                <button className="text-gray-400 hover:text-[#10b981] transition-colors">
                  <Download className="w-5 h-5" />
                </button>
              </div>

              {/* T-Shirt Canvas */}
              <div className="relative mx-auto max-w-md">
                <div
                  ref={canvasRef}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className="relative aspect-square rounded-lg overflow-hidden"
                  style={{ backgroundColor: shirtColor }}
                >
                  {/* Design Area */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-3/4 h-2/3 border-2 border-dashed border-gray-600">
                      {elements.map((element) => (
                        <div
                          key={element.id}
                          draggable
                          onDragStart={(e) => handleDragStart(e, element.id)}
                          onClick={() => setSelectedElement(element.id)}
                          className={`absolute cursor-move ${
                            selectedElement === element.id ? 'ring-2 ring-[#10b981]' : ''
                          }`}
                          style={{
                            left: element.x,
                            top: element.y,
                            transform: `rotate(${element.rotation}deg) scale(${element.scale})`,
                            transformOrigin: 'center',
                          }}
                        >
                          {element.type === 'text' ? (
                            <div
                              style={{
                                fontSize: element.fontSize,
                                fontFamily: element.fontFamily,
                                color: element.color,
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {element.content}
                            </div>
                          ) : (
                            <img
                              src={element.content}
                              alt="Design element"
                              className="max-w-[200px] max-h-[200px]"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-center text-gray-400 text-sm mt-4">
                  Drag elements to position them on the t-shirt
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Panel - Order */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3 space-y-4"
          >
            {/* Product Options */}
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
              <h2 className="text-white font-semibold mb-4">Options</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Size</label>
                  <select className="w-full bg-[#1a1a1a] text-white px-4 py-2 rounded-lg border border-[#262626] outline-none focus:border-[#10b981]">
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                    <option>XXL</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Quantity</label>
                  <div className="flex items-center bg-[#1a1a1a] rounded-lg border border-[#262626]">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-[#262626] transition-colors"
                    >
                      <Minus className="w-4 h-4 text-white" />
                    </button>
                    <span className="px-6 text-white font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-[#262626] transition-colors"
                    >
                      <Plus className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-[#0a0a0a] rounded-lg p-6 border border-[#262626]">
              <h2 className="text-white font-semibold mb-4">Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Base Price</span>
                  <span className="text-white">${basePrice}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Quantity</span>
                  <span className="text-white">×{quantity}</span>
                </div>
                <div className="border-t border-[#262626] pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-[#10b981] font-bold text-2xl">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className="w-full bg-[#10b981] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#0d9668] transition-all duration-300 hover:scale-105"
              >
                Add to Cart
              </button>
            </div>

            {/* Tips */}
            <div className="bg-[#10b981]/10 rounded-lg p-6 border border-[#10b981]/20">
              <h3 className="text-[#10b981] font-semibold mb-2">💡 Tips</h3>
              <ul className="text-gray-400 text-sm space-y-2">
                <li>• Drag elements to position them</li>
                <li>• Click to select and edit</li>
                <li>• Use high-res images for best quality</li>
                <li>• Experiment with colors and fonts</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
